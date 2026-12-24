export class Review {
    _id: string = '';
    memberId: string = '';
    memberUsername: string = '';
    spaceId: string = '';
    type: 'like' | 'dislike' = 'like';
    comment: string = '';
    createdAt: string = '';
}