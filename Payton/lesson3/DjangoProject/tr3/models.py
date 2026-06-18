from django.db import models

# Create your models here.

from django.db import models

# Create your models here.
class Author(models.Model):
    firstName = models.CharField(max_length=100)
    lastName = models.CharField(max_length=100)

    def __str__(self):
        return f'{self.firstName} {self.lastName}'
class Book(models.Model):
    name = models.CharField(max_length=100)
    price = models.FloatField()
    publishYear = models.DateField()
    authors = models.ManyToManyField(Author)
    def __str__(self):
        return f'{self.name} {self.price} {self.publishYear} {self.authors.__str__()}'
