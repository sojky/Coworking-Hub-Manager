import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Review } from '../models/review';

export interface ReviewStatus {
    confirmedCount: number;
    reviewCount: number;
    canReview: boolean;
}

@Injectable({ providedIn: 'root' })
export class ReviewService {
    http = inject(HttpClient);
    uri = 'http://localhost:4000/reviews';

    getSpaceReviews(spaceId: string){
        return this.http.get<Review[]>(`${this.uri}/getSpaceReviews/${spaceId}`);
    }

    addReview(data: {
        memberId: string;
        memberUsername: string;
        spaceId: string;
        type: 'like' | 'dislike';
        comment: string;
    }){
        return this.http.post<Review>(`${this.uri}/add`, data);
    }

    getMemberReviewStatus(memberId: string, spaceId: string){
        return this.http.get<ReviewStatus>(`${this.uri}/status/${memberId}/${spaceId}`);
    }
}