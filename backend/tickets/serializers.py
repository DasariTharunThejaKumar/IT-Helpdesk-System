from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Department, Ticket, Comment


# User Serializer
class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['id', 'username', 'email']


# Staff Serializer
class StaffSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['id', 'username', 'email']
        read_only_fields = ['id', 'username', 'email']


# Department Serializer
class DepartmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Department
        fields = '__all__'


# Comment Serializer
class CommentSerializer(serializers.ModelSerializer):

    author_name = serializers.ReadOnlyField(
        source='author.username'
    )

    class Meta:
        model = Comment

        fields = [
            'id',
            'ticket',
            'author',
            'author_name',
            'message',
            'created_at'
        ]

        read_only_fields = [
            'ticket',
            'author',
            'created_at'
        ]


# Main Ticket Serializer
class TicketSerializer(serializers.ModelSerializer):

    created_by_name = serializers.ReadOnlyField(
        source='created_by.username'
    )

    assigned_to_name = serializers.ReadOnlyField(
        source='assigned_to.username'
    )

    comments = CommentSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Ticket
        fields = '__all__'

        read_only_fields = [
            'created_by',
            'assigned_to',
            'status',
            'created_at',
            'updated_at'
        ]


# Ticket Assignment Serializer
class TicketAssignSerializer(serializers.ModelSerializer):

    class Meta:
        model = Ticket
        fields = ['assigned_to']

    def validate_assigned_to(self, user):

        if user is not None and not user.is_staff:
            raise serializers.ValidationError(
                "Only staff members can be assigned tickets."
            )

        return user


# Ticket Status Serializer
class TicketStatusSerializer(serializers.ModelSerializer):

    class Meta:
        model = Ticket
        fields = ['status']
        