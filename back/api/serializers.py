from rest_framework import serializers
from .models import Autor, Editora, Livro

class AutorSerializers(serializers.ModelSerializer):
    class Meta:
        model = Autor
        fields = '__all__'

class EditoraSerializers(serializers.ModelSerializer):
    class Meta:
        model = Editora
        fields = '__all__'

class LivroSerializers(serializers.ModelSerializer):

    autor = AutorSerializers(read_only=True)
    editora = EditoraSerializers(read_only=True)

    class Meta:
        model = Livro
        fields = ['titulo', 'subtitulo', 'autor', 'editora', 'isbn', 'descricao', 'idioma', 'ano', 'paginas', 'preco', 'estoque', 'desconto', 'disponivel', 'dimensoes', 'peso']
