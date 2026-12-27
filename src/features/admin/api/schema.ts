// npm run gen:admin-api로 만든 파일. 손으로 고치지 않는다.

export interface paths {
	"/api/v1/me": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** Get Me */
		get: operations["get_me_api_v1_me_get"];
		put?: never;
		post?: never;
		/**
		 * Delete Me
		 * @description 탈퇴 요청. 7일 동안은 `POST /api/v1/me/restore`로 되돌릴 수 있다.
		 */
		delete: operations["delete_me_api_v1_me_delete"];
		options?: never;
		head?: never;
		/** Update Me */
		patch: operations["update_me_api_v1_me_patch"];
		trace?: never;
	};
	"/api/v1/kids/admin/stats": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** 관리자 통계 */
		get: operations["stats_api_v1_kids_admin_stats_get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/literacy-items": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** 문해력 문항 분석 */
		get: operations["literacy_items_api_v1_kids_admin_literacy_items_get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/users": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** 회원 목록 */
		get: operations["list_users_api_v1_kids_admin_users_get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/users/{user_id}": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		get?: never;
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		/** 관리자 지정·해제 */
		patch: operations["update_user_api_v1_kids_admin_users__user_id__patch"];
		trace?: never;
	};
	"/api/v1/kids/admin/reports": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/**
		 * 신고·문의 목록
		 * @description 처리 대기 중인 것이 먼저 온다. 신고는 대상 글·댓글의 지금 상태를 함께 준다.
		 */
		get: operations["list_reports_api_v1_kids_admin_reports_get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/reports/{report_id}": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		get?: never;
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		/**
		 * 신고·문의 처리·반려
		 * @description 답변은 신고자의 내 신고 목록에 보인다. 대상 글·댓글 숨김은 글·댓글 API로 따로 한다.
		 */
		patch: operations["update_report_api_v1_kids_admin_reports__report_id__patch"];
		trace?: never;
	};
	"/api/v1/kids/admin/posts": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** 글 목록 */
		get: operations["list_posts_api_v1_kids_admin_posts_get"];
		put?: never;
		/** 공지 쓰기 */
		post: operations["create_notice_api_v1_kids_admin_posts_post"];
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/posts/{post_id}": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/**
		 * 글 상세
		 * @description 숨긴 글도 준다. 조회수로 세지 않는다.
		 */
		get: operations["get_post_api_v1_kids_admin_posts__post_id__get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		/** 공지 지정·글 숨김·복구 */
		patch: operations["update_post_api_v1_kids_admin_posts__post_id__patch"];
		trace?: never;
	};
	"/api/v1/kids/admin/posts/{post_id}/image": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/**
		 * 글 이미지(관리자)
		 * @description 숨긴 글의 이미지도 준다(신고 확인용).
		 */
		get: operations["get_post_image_api_v1_kids_admin_posts__post_id__image_get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/comments": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** 댓글 목록 */
		get: operations["list_comments_api_v1_kids_admin_comments_get"];
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/comments/{comment_id}": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		get?: never;
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		/** 댓글 숨김·복구 */
		patch: operations["update_comment_api_v1_kids_admin_comments__comment_id__patch"];
		trace?: never;
	};
	"/api/v1/kids/admin/popups": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		/** 팝업 목록 */
		get: operations["list_popups_api_v1_kids_admin_popups_get"];
		put?: never;
		/** 팝업 만들기 */
		post: operations["create_popup_api_v1_kids_admin_popups_post"];
		delete?: never;
		options?: never;
		head?: never;
		patch?: never;
		trace?: never;
	};
	"/api/v1/kids/admin/popups/{popup_id}": {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		get?: never;
		put?: never;
		post?: never;
		delete?: never;
		options?: never;
		head?: never;
		/** 팝업 고치기·켜고 끄기 */
		patch: operations["update_popup_api_v1_kids_admin_popups__popup_id__patch"];
		trace?: never;
	};
}
export type webhooks = Record<string, never>;
export interface components {
	schemas: {
		/** MeResponse */
		MeResponse: {
			/**
			 * Id
			 * Format: uuid
			 */
			id: string;
			/** Nickname */
			nickname: string | null;
			/** Authprovider */
			authProvider: string;
			/**
			 * Createdat
			 * Format: date-time
			 */
			createdAt: string;
		};
		/** ErrorResponse */
		ErrorResponse: {
			/** Error */
			error: string;
		};
		/**
		 * DeleteMeRequest
		 * @description 탈퇴 요청. Apple로 로그인한 적 있는 회원만 두 값을 보낸다.
		 *
		 *     앱이 탈퇴 직전에 Apple 로그인을 다시 받아 얻은 authorization code(5분 안에 1번만 쓸 수 있다)와,
		 *     그 code를 받은 앱. 서버가 앱에 맞는 client_id로 토큰을 바꿔 바로 해지한다.
		 */
		DeleteMeRequest: {
			/** App */
			app?: ("kids" | "adult" | "web") | null;
			/** Appleauthorizationcode */
			appleAuthorizationCode?: string | null;
		};
		/** DeletionResponse */
		DeletionResponse: {
			/**
			 * Deletedat
			 * Format: date-time
			 */
			deletedAt: string;
			/**
			 * Purgeafter
			 * Format: date-time
			 */
			purgeAfter: string;
		};
		/** InvalidInputError */
		InvalidInputError: {
			/** Error */
			error: string;
			/** Field */
			field?: string | null;
		};
		/** UpdateMeRequest */
		UpdateMeRequest: {
			/** Nickname */
			nickname: string;
		};
		/**
		 * AdminStatsResponse
		 * @description 우리 DB의 건수 집계. 옛 통계의 방문·사용 시간은 없다(버린 사용 기록 표를 읽던 숫자).
		 */
		AdminStatsResponse: {
			/**
			 * Period
			 * @enum {string}
			 */
			period: "today" | "7d" | "30d" | "all";
			/** Since */
			since: string | null;
			members: components["schemas"]["Metric"];
			kidsMembers: components["schemas"]["Metric"];
			children: components["schemas"]["Metric"];
			readBooks: components["schemas"]["Metric"];
			literacyAssessments: components["schemas"]["Metric"];
			posts: components["schemas"]["Metric"];
			comments: components["schemas"]["Metric"];
			reports: components["schemas"]["Metric"];
			/** Pendingreports */
			pendingReports: number;
		};
		/** Metric */
		Metric: {
			/** Total */
			total: number;
			/** Inperiod */
			inPeriod: number;
		};
		/**
		 * LiteracyItemsResponse
		 * @description 검수된 문항별 응답 분석(옛 `get_literacy_item_analytics`). 재검수 필요 문항이 먼저 온다.
		 */
		LiteracyItemsResponse: {
			summary: components["schemas"]["LiteracyItemsSummary"];
			/** Items */
			items: components["schemas"]["LiteracyItem"][];
		};
		/** LiteracyItemsSummary */
		LiteracyItemsSummary: {
			/** Totalresponses */
			totalResponses: number;
			/** Uniqueitemstested */
			uniqueItemsTested: number;
			/** Totalverifieditems */
			totalVerifiedItems: number;
			/** Avgaccuracyrate */
			avgAccuracyRate: number;
			/** Avgunsurerate */
			avgUnsureRate: number;
			/** Flaggedcount */
			flaggedCount: number;
		};
		/** LiteracyItem */
		LiteracyItem: {
			/**
			 * Questionid
			 * Format: uuid
			 */
			questionId: string;
			/** Gradelevel */
			gradeLevel: number | null;
			/** Passagetitle */
			passageTitle: string | null;
			/** Area */
			area: string;
			/** Questiontype */
			questionType: string;
			/** Question */
			question: string;
			/** Attemptcount */
			attemptCount: number;
			/** Accuracyrate */
			accuracyRate: number;
			/** Unsurerate */
			unsureRate: number;
			/** Avgtimesec */
			avgTimeSec: number;
			/** Discriminationindex */
			discriminationIndex: number | null;
			/** Needsreview */
			needsReview: boolean;
			/** Reviewreasons */
			reviewReasons: string[];
		};
		/**
		 * AdminUserListResponse
		 * @description 가입 최신순.
		 */
		AdminUserListResponse: {
			/** Page */
			page: number;
			/** Total */
			total: number;
			/** Items */
			items: components["schemas"]["AdminUser"][];
		};
		/** AdminUser */
		AdminUser: {
			/**
			 * Id
			 * Format: uuid
			 */
			id: string;
			/** Nickname */
			nickname: string | null;
			/** Authprovider */
			authProvider: string;
			/** Isadmin */
			isAdmin: boolean;
			/** Childcount */
			childCount: number;
			/** Postcount */
			postCount: number;
			/**
			 * Createdat
			 * Format: date-time
			 */
			createdAt: string;
			/** Deletedat */
			deletedAt: string | null;
		};
		/** UpdateUserRequest */
		UpdateUserRequest: {
			/** Isadmin */
			isAdmin: boolean;
		};
		/**
		 * AdminReportListResponse
		 * @description 대기 중인 것이 먼저, 그다음 최신순.
		 */
		AdminReportListResponse: {
			/** Page */
			page: number;
			/** Total */
			total: number;
			/** Items */
			items: components["schemas"]["AdminReport"][];
		};
		/** AdminReport */
		AdminReport: {
			/**
			 * Id
			 * Format: uuid
			 */
			id: string;
			/** Type */
			type: string;
			/** Title */
			title: string;
			/** Content */
			content: string;
			/**
			 * Reporterid
			 * Format: uuid
			 */
			reporterId: string;
			/** Reporternickname */
			reporterNickname: string | null;
			/** Targettype */
			targetType: string | null;
			target: components["schemas"]["ReportTarget"] | null;
			/**
			 * Status
			 * @enum {string}
			 */
			status: "pending" | "resolved" | "rejected";
			/** Replycontent */
			replyContent: string | null;
			/**
			 * Createdat
			 * Format: date-time
			 */
			createdAt: string;
			/**
			 * Updatedat
			 * Format: date-time
			 */
			updatedAt: string;
		};
		/**
		 * ReportTarget
		 * @description 신고한 글·댓글의 지금 상태. 대상이 사라졌으면(탈퇴로 지워짐 등) 신고의 `target`이 null.
		 */
		ReportTarget: {
			/** Postid */
			postId: number;
			/** Commentid */
			commentId: number | null;
			/** Posttitle */
			postTitle: string;
			/** Content */
			content: string;
			/**
			 * Authorid
			 * Format: uuid
			 */
			authorId: string;
			/** Authornickname */
			authorNickname: string;
			/** Isdeleted */
			isDeleted: boolean;
		};
		/**
		 * UpdateReportRequest
		 * @description 처리(resolved)는 답변이 필요하고, 반려(rejected)는 답변을 함께 남길 수 있다.
		 */
		UpdateReportRequest: {
			/**
			 * Status
			 * @enum {string}
			 */
			status: "resolved" | "rejected";
			/** Replycontent */
			replyContent?: string | null;
		};
		/**
		 * AdminPostListResponse
		 * @description 최신순. 지운 글도 들어 있다.
		 */
		AdminPostListResponse: {
			/** Page */
			page: number;
			/** Total */
			total: number;
			/** Items */
			items: components["schemas"]["AdminPost"][];
		};
		/** AdminPost */
		AdminPost: {
			/** Id */
			id: number;
			/** Category */
			category: string;
			/** Title */
			title: string;
			/** Content */
			content: string;
			/**
			 * Authorid
			 * Format: uuid
			 */
			authorId: string;
			/** Authornickname */
			authorNickname: string;
			/** Isnotice */
			isNotice: boolean;
			/** Isdeleted */
			isDeleted: boolean;
			/** Imageurl */
			imageUrl: string | null;
			/** Viewcount */
			viewCount: number;
			/** Likecount */
			likeCount: number;
			/** Commentcount */
			commentCount: number;
			/** Reportcount */
			reportCount: number;
			/**
			 * Createdat
			 * Format: date-time
			 */
			createdAt: string;
		};
		/**
		 * CreateNoticeRequest
		 * @description 공지 글. 작성자는 '북콕 운영팀'으로 보이고 커뮤니티 목록 맨 위에 온다.
		 */
		CreateNoticeRequest: {
			/**
			 * Category
			 * @enum {string}
			 */
			category: "유아동 독서 고민" | "유아동 교육 고민" | "자유게시판";
			/** Title */
			title: string;
			/** Content */
			content: string;
		};
		/** UpdatePostRequest */
		UpdatePostRequest: {
			/** Isnotice */
			isNotice?: boolean | null;
			/** Isdeleted */
			isDeleted?: boolean | null;
		};
		/**
		 * AdminCommentListResponse
		 * @description 최신순. 지운 댓글도 들어 있다.
		 */
		AdminCommentListResponse: {
			/** Page */
			page: number;
			/** Total */
			total: number;
			/** Items */
			items: components["schemas"]["AdminComment"][];
		};
		/** AdminComment */
		AdminComment: {
			/** Id */
			id: number;
			/** Postid */
			postId: number;
			/** Posttitle */
			postTitle: string;
			/** Parentid */
			parentId: number | null;
			/** Content */
			content: string;
			/**
			 * Authorid
			 * Format: uuid
			 */
			authorId: string;
			/** Authornickname */
			authorNickname: string;
			/** Isdeleted */
			isDeleted: boolean;
			/** Reportcount */
			reportCount: number;
			/**
			 * Createdat
			 * Format: date-time
			 */
			createdAt: string;
		};
		/** UpdateCommentRequest */
		UpdateCommentRequest: {
			/** Isdeleted */
			isDeleted: boolean;
		};
		/**
		 * AdminPopupListResponse
		 * @description 최신순. 앱은 사용 중이고 만료되지 않은 것 중 가장 최근 하나를 보여 준다.
		 */
		AdminPopupListResponse: {
			/** Items */
			items: components["schemas"]["AdminPopup"][];
		};
		/** AdminPopup */
		AdminPopup: {
			/**
			 * Id
			 * Format: uuid
			 */
			id: string;
			/** Title */
			title: string;
			/** Content */
			content: string | null;
			/** Imageurl */
			imageUrl: string | null;
			/** Linkurl */
			linkUrl: string | null;
			/** Isactive */
			isActive: boolean;
			/** Expiresat */
			expiresAt: string | null;
			/**
			 * Createdat
			 * Format: date-time
			 */
			createdAt: string;
		};
		/** CreatePopupRequest */
		CreatePopupRequest: {
			/** Title */
			title: string;
			/** Content */
			content?: string | null;
			/** Imageurl */
			imageUrl?: string | null;
			/** Linkurl */
			linkUrl?: string | null;
			/**
			 * Isactive
			 * @default true
			 */
			isActive: boolean;
			/** Expiresat */
			expiresAt?: string | null;
		};
		/**
		 * UpdatePopupRequest
		 * @description 보낸 필드만 바꾼다. content·imageUrl·linkUrl·expiresAt은 null을 보내면 지운다.
		 */
		UpdatePopupRequest: {
			/** Title */
			title?: string | null;
			/** Content */
			content?: string | null;
			/** Imageurl */
			imageUrl?: string | null;
			/** Linkurl */
			linkUrl?: string | null;
			/** Isactive */
			isActive?: boolean | null;
			/** Expiresat */
			expiresAt?: string | null;
		};
	};
	responses: never;
	parameters: never;
	requestBodies: never;
	headers: never;
	pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
	get_me_api_v1_me_get: {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["MeResponse"];
				};
			};
			/** @description 로그인 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 탈퇴 유예 중(account_deleted) */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	delete_me_api_v1_me_delete: {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		requestBody?: {
			content: {
				"application/json": components["schemas"]["DeleteMeRequest"] | null;
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["DeletionResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 토큰이 없거나 잘못됨(unauthorized), 로그인한 지 5분이 지남(reauth_required) */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 이미 탈퇴 유예 중(account_deleted), 전환기 Supabase 토큰(firebase_login_required) */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description Apple 토큰 해지 실패(탈퇴하지 않음) */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	update_me_api_v1_me_patch: {
		parameters: {
			query?: never;
			header?: never;
			path?: never;
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["UpdateMeRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["MeResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 탈퇴 유예 중(account_deleted) */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	stats_api_v1_kids_admin_stats_get: {
		parameters: {
			query?: {
				period?: "today" | "7d" | "30d" | "all";
			};
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminStatsResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	literacy_items_api_v1_kids_admin_literacy_items_get: {
		parameters: {
			query?: {
				gradeLevel?: number | null;
			};
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["LiteracyItemsResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	list_users_api_v1_kids_admin_users_get: {
		parameters: {
			query?: {
				q?: string | null;
				isAdmin?: boolean | null;
				page?: number;
			};
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminUserListResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	update_user_api_v1_kids_admin_users__user_id__patch: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				user_id: string;
			};
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["UpdateUserRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminUser"];
				};
			};
			/** @description 입력 검증 실패(invalid_input), 내 관리자 권한 해제(cannot_change_self) */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	list_reports_api_v1_kids_admin_reports_get: {
		parameters: {
			query?: {
				status?: ("pending" | "resolved" | "rejected") | null;
				type?: ("report" | "inquiry") | null;
				page?: number;
			};
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminReportListResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	update_report_api_v1_kids_admin_reports__report_id__patch: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				report_id: string;
			};
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["UpdateReportRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminReport"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	list_posts_api_v1_kids_admin_posts_get: {
		parameters: {
			query?: {
				q?: string | null;
				category?:
					| ("유아동 독서 고민" | "유아동 교육 고민" | "자유게시판")
					| null;
				isNotice?: boolean | null;
				isDeleted?: boolean | null;
				page?: number;
			};
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPostListResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	create_notice_api_v1_kids_admin_posts_post: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["CreateNoticeRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			201: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPost"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	get_post_api_v1_kids_admin_posts__post_id__get: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				/** @description 글 id */
				post_id: number;
			};
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPost"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	update_post_api_v1_kids_admin_posts__post_id__patch: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				/** @description 글 id */
				post_id: number;
			};
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["UpdatePostRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPost"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	get_post_image_api_v1_kids_admin_posts__post_id__image_get: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				/** @description 글 id */
				post_id: number;
			};
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description 이미지 */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"image/jpeg": unknown;
					"image/png": unknown;
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	list_comments_api_v1_kids_admin_comments_get: {
		parameters: {
			query?: {
				postId?: number | null;
				isDeleted?: boolean | null;
				page?: number;
			};
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminCommentListResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	update_comment_api_v1_kids_admin_comments__comment_id__patch: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				/** @description 댓글 id */
				comment_id: number;
			};
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["UpdateCommentRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminComment"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	list_popups_api_v1_kids_admin_popups_get: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody?: never;
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPopupListResponse"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	create_popup_api_v1_kids_admin_popups_post: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path?: never;
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["CreatePopupRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			201: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPopup"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
	update_popup_api_v1_kids_admin_popups__popup_id__patch: {
		parameters: {
			query?: never;
			header?: {
				/** @description Firebase App Check 토큰(키즈 앱·웹) */
				"X-Firebase-AppCheck"?: string | null;
			};
			path: {
				popup_id: string;
			};
			cookie?: never;
		};
		requestBody: {
			content: {
				"application/json": components["schemas"]["UpdatePopupRequest"];
			};
		};
		responses: {
			/** @description Successful Response */
			200: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["AdminPopup"];
				};
			};
			/** @description 입력 검증 실패 */
			400: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["InvalidInputError"];
				};
			};
			/** @description 로그인 또는 App Check 토큰이 없거나 잘못됨 */
			401: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 관리자가 아님(admin_required), 탈퇴 유예 중이거나 허용되지 않은 앱 */
			403: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 없음(not_found) */
			404: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
			/** @description 키즈 데이터 저장소나 이미지 저장소를 쓸 수 없음 */
			503: {
				headers: {
					[name: string]: unknown;
				};
				content: {
					"application/json": components["schemas"]["ErrorResponse"];
				};
			};
		};
	};
}
