from rest_framework import permissions


class IsOrganiserOwnerOrReadOnly(permissions.BasePermission):

    # - visitors can read activities (GET, HEAD, OPTIONS).
    # - authenticated users with an organiser_profile can create activities (POST).
    # - organisers who own activities can edit or delete it (PUT, PATCH, DELETE).

    message = "You must be the organiser of this activity to modify or delete it."

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True

        if not request.user or not request.user.is_authenticated:
            self.message = "Authentication required."
            return False

        if request.method == "POST" and not hasattr(request.user, "organiser_profile"):
            self.message = "An organiser profile is required to create activities."
            return False

        if request.user.is_staff:
            return True

        if not hasattr(request.user, "organiser_profile"):
            self.message = "Only organiser accounts can create or manage activities."
            return False

        return True

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True

        if request.user.is_staff:
            return True

        return (
            hasattr(request.user, "organiser_profile")
            and obj.organiser == request.user.organiser_profile
        )