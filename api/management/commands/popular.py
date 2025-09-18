import pandas as pd
from django.core.management.base import BaseCommand
from django.db import transaction
from api.models import Autor

class Command(BaseCommand):
    help = "Popula a base de dados com autores a partir de um arquivo CSV."

    def add_arguments(self, parser):
        parser.add_argument("--arquivo", default="population/autores.csv", help="Caminho para o arquivo CSV")
        parser.add_argument("--truncate", action="store_true", help="Remove todos os autores antes de inserir")
        parser.add_argument("--update", action="store_true", help="Atualiza autores existentes em vez de criar novos")

    @transaction.atomic
    def handle(self, *args, **options):
        caminho_arquivo = options["arquivo"]

        try:
            df = pd.read_csv(caminho_arquivo, encoding="utf-8-sig")
        except FileNotFoundError:
            self.stderr.write(self.style.ERROR(f"Arquivo não encontrado: {caminho_arquivo}"))
            return
        except Exception as e:
            self.stderr.write(self.style.ERROR(f"Erro ao ler o arquivo CSV: {str(e)}"))
            return

        df.columns = [c.strip().lower().lstrip("\ufeff") for c in df.columns]

    
        df = df.rename(columns={
            "autor": "nome",
            "s_autor": "sobrenome",
            "nasc": "data_nasc",
            "nacio": "nacion"
        })

        self.stdout.write(self.style.NOTICE(f"Colunas após renomear: {df.columns.tolist()}"))

        obrigatorias = ["nome", "sobrenome", "data_nasc"]
        ausentes = [col for col in obrigatorias if col not in df.columns]
        if ausentes:
            self.stderr.write(self.style.ERROR(f"Colunas obrigatórias ausentes no CSV: {ausentes}"))
            return

        if options["truncate"]:
            Autor.objects.all().delete()
            self.stdout.write(self.style.WARNING("Todos os autores foram removidos."))

        # Limpeza dos dados
        df["nome"] = df["nome"].astype(str).str.strip()
        df["sobrenome"] = df["sobrenome"].astype(str).str.strip()
        df["data_nasc"] = pd.to_datetime(df["data_nasc"], errors="coerce", format="%Y-%m-%d").dt.date
        df["nacion"] = df.get("nacion", pd.Series([""] * len(df))).astype(str).str.strip().str.capitalize().replace({"": None})

        df = df.query("nome != '' and sobrenome != ''")
        df = df.dropna(subset=["data_nasc"])

        if options["update"]:
            criados = atualizados = 0
            for r in df.itertuples(index=False):
                _, created = Autor.objects.update_or_create(
                    nome=r.nome,
                    sobrenome=r.sobrenome,
                    data_nasc=r.data_nasc,
                    defaults={"nacion": r.nacion}
                )
                criados += int(created)
                atualizados += int(not created)
            self.stdout.write(self.style.SUCCESS(f"Criados: {criados} | Atualizados: {atualizados}"))
        else:
            objs = [
                Autor(
                    nome=r.nome,
                    sobrenome=r.sobrenome,
                    data_nasc=r.data_nasc,
                    nacion=r.nacion
                )
                for r in df.itertuples(index=False)
            ]
            Autor.objects.bulk_create(objs, ignore_conflicts=True)
            self.stdout.write(self.style.SUCCESS(f"Criados: {len(objs)} autores inseridos."))
