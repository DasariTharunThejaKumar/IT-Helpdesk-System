from django.contrib import admin
from .models import Department, Ticket, Comment


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')
    search_fields = ('name',)


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'title',
        'department',
        'priority',
        'status',
        'created_by',
        'assigned_to',
        'created_at',
    )

    list_filter = (
        'status',
        'priority',
        'department',
    )

    search_fields = (
        'title',
        'description',
    )

    ordering = ('-created_at',)


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'ticket',
        'author',
        'created_at',
    )

    search_fields = ('message',)
    