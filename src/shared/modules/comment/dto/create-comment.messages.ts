export const CreateCommentValidationMessage = {
  text: {
    minLength: 'Minimum comment length must be 5',
    maxLength: 'Maximum comment length must be 1024',
  },
  rating: {
    min: 'Minimum rating must be 1',
    max: 'Maximum rating must be 5',
    integer: 'Rating must be an integer',
  },
  userId: {
    invalidId: 'UserId field must be a valid id',
  },
} as const;
