from rest_framework import generics
from rest_framework.permissions import (
    IsAuthenticated,
    IsAdminUser
)
from rest_framework.exceptions import PermissionDenied
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User

from .models import Department, Ticket, Comment

from .serializers import (
    DepartmentSerializer,
    TicketSerializer,
    TicketAssignSerializer,
    TicketStatusSerializer,
    CommentSerializer,
    StaffSerializer
)


# =====================================
# Department List API
# =====================================

class DepartmentListView(generics.ListAPIView):

    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = [IsAuthenticated]


# =====================================
# Staff List API
# =====================================

class StaffListView(generics.ListAPIView):

    serializer_class = StaffSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):

        return User.objects.filter(
            is_staff=True,
            is_active=True
        ).order_by('username')


# =====================================
# Ticket List and Create API
# =====================================

class TicketListCreateView(generics.ListCreateAPIView):

    serializer_class = TicketSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        user = self.request.user

        if user.is_staff:
            return Ticket.objects.all().order_by(
                '-created_at'
            )

        return Ticket.objects.filter(
            created_by=user
        ).order_by('-created_at')

    def perform_create(self, serializer):

        serializer.save(
            created_by=self.request.user,
            status='Open'
        )


# =====================================
# Ticket Assignment API
# =====================================

class TicketAssignView(generics.UpdateAPIView):

    queryset = Ticket.objects.all()
    serializer_class = TicketAssignSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['patch', 'options']


# =====================================
# Ticket Status Update API
# =====================================

class TicketStatusUpdateView(generics.UpdateAPIView):

    queryset = Ticket.objects.all()
    serializer_class = TicketStatusSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['patch', 'options']

    def perform_update(self, serializer):

        user = self.request.user
        ticket = self.get_object()

        if user.is_superuser:
            serializer.save()
            return

        if user.is_staff and ticket.assigned_to == user:
            serializer.save()
            return

        raise PermissionDenied(
            "You do not have permission to update "
            "this ticket's status."
        )


# =====================================
# Ticket Comment List and Create API
# =====================================

class TicketCommentListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]

    def get_ticket(self):

        ticket = get_object_or_404(
            Ticket,
            pk=self.kwargs['pk']
        )

        if (
            not self.request.user.is_staff
            and ticket.created_by != self.request.user
        ):

            raise PermissionDenied(
                "You cannot access this ticket."
            )

        return ticket

    def get_queryset(self):

        ticket = self.get_ticket()

        return Comment.objects.filter(
            ticket=ticket
        ).order_by('created_at')

    def perform_create(self, serializer):

        serializer.save(
            author=self.request.user,
            ticket=self.get_ticket()
        )

from rest_framework.views import APIView
from rest_framework.response import Response


# =====================================
# Current Logged-in User API
# =====================================

class CurrentUserView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        return Response({
            "username": user.username,
            "is_staff": user.is_staff,
            "is_superuser": user.is_superuser,
        })
    