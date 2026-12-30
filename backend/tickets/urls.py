from django.urls import path

from .views import (
    DepartmentListView,
    TicketListCreateView,
    TicketAssignView,
    TicketStatusUpdateView,
    TicketCommentListCreateView,
    StaffListView,
    CurrentUserView
)


urlpatterns = [

    # Department API
    path(
        'departments/',
        DepartmentListView.as_view(),
        name='department-list'
    ),

    # Staff List API
    path(
        'staff/',
        StaffListView.as_view(),
        name='staff-list'
    ),

    # Current Logged-in User API
    path(
        'me/',
        CurrentUserView.as_view(),
        name='current-user'
    ),

    # Ticket List and Create API
    path(
        'tickets/',
        TicketListCreateView.as_view(),
        name='ticket-list-create'
    ),

    # Ticket Assignment API
    path(
        'tickets/<int:pk>/assign/',
        TicketAssignView.as_view(),
        name='ticket-assign'
    ),

    # Ticket Status Update API
    path(
        'tickets/<int:pk>/status/',
        TicketStatusUpdateView.as_view(),
        name='ticket-status-update'
    ),

    # Ticket Comment API
    path(
        'tickets/<int:pk>/comments/',
        TicketCommentListCreateView.as_view(),
        name='ticket-comments'
    ),

]
