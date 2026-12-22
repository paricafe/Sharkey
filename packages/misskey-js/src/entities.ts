import type { ModerationLogPayloads } from './consts.js';
import type {
	AdminAdCreateRequest as AutogenAdminAdCreateRequest,
	AdminAdUpdateRequest as AutogenAdminAdUpdateRequest,
	AdminAnnouncementsCreateRequest as AutogenAdminAnnouncementsCreateRequest,
	AdminAnnouncementsListResponse as AutogenAdminAnnouncementsListResponse,
	AdminAnnouncementsUpdateRequest as AutogenAdminAnnouncementsUpdateRequest,
	AdminEmojiListRemoteResponse as AutogenAdminEmojiListRemoteResponse,
	AdminMetaResponse as AutogenAdminMetaResponse,
	AdminQueueJobsResponse,
	AdminUpdateMetaRequest as AutogenAdminUpdateMetaRequest,
	IWebhooksListResponse,
	UsersReactionsResponse,
} from './autogen/entities.js';
import type {
	Ad as AutogenAd,
	Announcement,
	Channel as AutogenChannel,
	ChatRoom as AutogenChatRoom,
	EmojiDetailed,
	MeDetailed as AutogenMeDetailed,
	Note,
	Notification,
	Page,
	QueueLogs,
	Role,
	RolePolicies,
	User,
	UserDetailedNotMe,
} from './autogen/models.js';
import type { AuthenticationResponseJSON, PublicKeyCredentialRequestOptionsJSON } from '@simplewebauthn/server';

export * from './autogen/entities.js';
export * from './autogen/models.js';

export type ID = string;
export type DateString = string;

type NonNullableRecord<T> = {
	[P in keyof T]-?: NonNullable<T[P]>;
};
type AllNullRecord<T> = {
	[P in keyof T]: null;
};

export type PureRenote =
	Omit<Note, 'renote' | 'renoteId' | 'reply' | 'replyId' | 'text' | 'cw' | 'files' | 'fileIds' | 'poll'>
	& AllNullRecord<Pick<Note, 'reply' | 'replyId' | 'text' | 'cw' | 'poll'>>
	& { files: []; fileIds: []; }
	& NonNullableRecord<Pick<Note, 'renoteId'>>
	& Pick<Note, 'renote'>;

export type PageEvent = {
	pageId: Page['id'];
	event: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	var: any;
	userId: User['id'];
	user: User;
};

export type ModerationLog = {
	id: ID;
	createdAt: DateString;
	userId: User['id'];
	user: UserDetailedNotMe | null;
} & ({
	type: 'updateServerSettings';
	info: ModerationLogPayloads['updateServerSettings'];
} | {
	type: 'approve';
	info: ModerationLogPayloads['approve'];
} | {
	type: 'decline';
	info: ModerationLogPayloads['decline'];
} | {
	type: 'suspend';
	info: ModerationLogPayloads['suspend'];
} | {
	type: 'unsuspend';
	info: ModerationLogPayloads['unsuspend'];
} | {
	type: 'acceptQuotesUser';
	info: ModerationLogPayloads['acceptQuotesUser'];
} | {
	type: 'rejectQuotesUser';
	info: ModerationLogPayloads['rejectQuotesUser'];
} | {
	type: 'acceptQuotesInstance';
	info: ModerationLogPayloads['acceptQuotesInstance'];
} | {
	type: 'rejectQuotesInstance';
	info: ModerationLogPayloads['rejectQuotesInstance'];
} | {
	type: 'updateUserNote';
	info: ModerationLogPayloads['updateUserNote'];
} | {
	type: 'addCustomEmoji';
	info: ModerationLogPayloads['addCustomEmoji'];
} | {
	type: 'updateCustomEmoji';
	info: ModerationLogPayloads['updateCustomEmoji'];
} | {
	type: 'deleteCustomEmoji';
	info: ModerationLogPayloads['deleteCustomEmoji'];
} | {
	type: 'assignRole';
	info: ModerationLogPayloads['assignRole'];
} | {
	type: 'unassignRole';
	info: ModerationLogPayloads['unassignRole'];
} | {
	type: 'createRole';
	info: ModerationLogPayloads['createRole'];
} | {
	type: 'updateProxyAccountDescription';
	info: ModerationLogPayloads['updateProxyAccountDescription'];
} | {
	type: 'setRoot';
	info: ModerationLogPayloads['setRoot'];
} | {
	type: 'updateRole';
	info: ModerationLogPayloads['updateRole'];
} | {
	type: 'deleteRole';
	info: ModerationLogPayloads['deleteRole'];
} | {
	type: 'clearQueue';
	info: ModerationLogPayloads['clearQueue'];
} | {
	type: 'promoteQueue';
	info: ModerationLogPayloads['promoteQueue'];
} | {
	type: 'pauseQueue';
	info: ModerationLogPayloads['pauseQueue'];
} | {
	type: 'resumeQueue';
	info: ModerationLogPayloads['resumeQueue'];
} | {
	type: 'deleteDriveFile';
	info: ModerationLogPayloads['deleteDriveFile'];
} | {
	type: 'deleteNote';
	info: ModerationLogPayloads['deleteNote'];
} | {
	type: 'createGlobalAnnouncement';
	info: ModerationLogPayloads['createGlobalAnnouncement'];
} | {
	type: 'createUserAnnouncement';
	info: ModerationLogPayloads['createUserAnnouncement'];
} | {
	type: 'updateGlobalAnnouncement';
	info: ModerationLogPayloads['updateGlobalAnnouncement'];
} | {
	type: 'updateUserAnnouncement';
	info: ModerationLogPayloads['updateUserAnnouncement'];
} | {
	type: 'deleteGlobalAnnouncement';
	info: ModerationLogPayloads['deleteGlobalAnnouncement'];
} | {
	type: 'deleteUserAnnouncement';
	info: ModerationLogPayloads['deleteUserAnnouncement'];
} | {
	type: 'setMandatoryCW';
	info: ModerationLogPayloads['setMandatoryCW'];
} | {
	type: 'setMandatoryCWForNote';
	info: ModerationLogPayloads['setMandatoryCWForNote'];
} | {
	type: 'setMandatoryCWForInstance';
	info: ModerationLogPayloads['setMandatoryCWForInstance'];
} | {
	type: 'restartMigration';
	info: ModerationLogPayloads['restartMigration'];
} | {
	type: 'resetPassword';
	info: ModerationLogPayloads['resetPassword'];
} | {
	type: 'suspendRemoteInstance';
	info: ModerationLogPayloads['suspendRemoteInstance'];
} | {
	type: 'unsuspendRemoteInstance';
	info: ModerationLogPayloads['unsuspendRemoteInstance'];
} | {
	type: 'rejectRemoteInstanceReports';
	info: ModerationLogPayloads['rejectRemoteInstanceReports'];
} | {
	type: 'acceptRemoteInstanceReports';
	info: ModerationLogPayloads['acceptRemoteInstanceReports'];
} | {
	type: 'updateRemoteInstanceNote';
	info: ModerationLogPayloads['updateRemoteInstanceNote'];
} | {
	type: 'markSensitiveDriveFile';
	info: ModerationLogPayloads['markSensitiveDriveFile'];
} | {
	type: 'unmarkSensitiveDriveFile';
	info: ModerationLogPayloads['unmarkSensitiveDriveFile'];
} | {
	type: 'createInvitation';
	info: ModerationLogPayloads['createInvitation'];
} | {
	type: 'createAd';
	info: ModerationLogPayloads['createAd'];
} | {
	type: 'updateAd';
	info: ModerationLogPayloads['updateAd'];
} | {
	type: 'deleteAd';
	info: ModerationLogPayloads['deleteAd'];
} | {
	type: 'createAvatarDecoration';
	info: ModerationLogPayloads['createAvatarDecoration'];
} | {
	type: 'updateAvatarDecoration';
	info: ModerationLogPayloads['updateAvatarDecoration'];
} | {
	type: 'deleteAvatarDecoration';
	info: ModerationLogPayloads['deleteAvatarDecoration'];
} | {
	type: 'resolveAbuseReport';
	info: ModerationLogPayloads['resolveAbuseReport'];
} | {
	type: 'forwardAbuseReport';
	info: ModerationLogPayloads['forwardAbuseReport'];
} | {
	type: 'updateAbuseReportNote';
	info: ModerationLogPayloads['updateAbuseReportNote'];
} | {
	type: 'unsetMfa';
	info: ModerationLogPayloads['unsetMfa'];
} | {
	type: 'unsetUserAvatar';
	info: ModerationLogPayloads['unsetUserAvatar'];
} | {
	type: 'unsetUserBanner';
	info: ModerationLogPayloads['unsetUserBanner'];
} | {
	type: 'createSystemWebhook';
	info: ModerationLogPayloads['createSystemWebhook'];
} | {
	type: 'updateSystemWebhook';
	info: ModerationLogPayloads['updateSystemWebhook'];
} | {
	type: 'deleteSystemWebhook';
	info: ModerationLogPayloads['deleteSystemWebhook'];
} | {
	type: 'createAbuseReportNotificationRecipient';
	info: ModerationLogPayloads['createAbuseReportNotificationRecipient'];
} | {
	type: 'updateAbuseReportNotificationRecipient';
	info: ModerationLogPayloads['updateAbuseReportNotificationRecipient'];
} | {
	type: 'deleteAbuseReportNotificationRecipient';
	info: ModerationLogPayloads['deleteAbuseReportNotificationRecipient'];
} | {
	type: 'deleteAccount';
	info: ModerationLogPayloads['deleteAccount'];
} | {
	type: 'deletePage';
	info: ModerationLogPayloads['deletePage'];
} | {
	type: 'deleteFlash';
	info: ModerationLogPayloads['deleteFlash'];
} | {
	type: 'deleteGalleryPost';
	info: ModerationLogPayloads['deleteGalleryPost'];
} | {
	type: 'deleteChatRoom';
	info: ModerationLogPayloads['deleteChatRoom'];
} | {
	type: 'clearUserFiles';
	info: ModerationLogPayloads['clearUserFiles'];
} | {
	type: 'nsfwUser';
	info: ModerationLogPayloads['nsfwUser'];
} | {
	type: 'unNsfwUser';
	info: ModerationLogPayloads['unNsfwUser'];
} | {
	type: 'silenceUser';
	info: ModerationLogPayloads['silenceUser'];
} | {
	type: 'unSilenceUser';
	info: ModerationLogPayloads['unSilenceUser'];
} | {
	type: 'createAccount';
	info: ModerationLogPayloads['createAccount'];
} | {
	type: 'clearRemoteFiles';
	info: ModerationLogPayloads['clearRemoteFiles'];
} | {
	type: 'clearOwnerlessFiles';
	info: ModerationLogPayloads['clearOwnerlessFiles'];
} | {
	type: 'updateCustomEmojis';
	info: ModerationLogPayloads['updateCustomEmojis'];
} | {
	type: 'importCustomEmojis';
	info: ModerationLogPayloads['importCustomEmojis'];
} | {
	type: 'clearInstanceFiles';
	info: ModerationLogPayloads['clearInstanceFiles'];
} | {
	type: 'severFollowRelations';
	info: ModerationLogPayloads['severFollowRelations'];
} | {
	type: 'createPromo';
	info: ModerationLogPayloads['createPromo'];
} | {
	type: 'addRelay';
	info: ModerationLogPayloads['addRelay'];
} | {
	type: 'removeRelay';
	info: ModerationLogPayloads['removeRelay'];
});

export type ServerStats = {
	cpu: number;
	mem: {
		used: number;
		active: number;
	};
	net: {
		rx: number;
		tx: number;
	};
	fs: {
		r: number;
		w: number;
	}
};

export type ServerStatsLog = ServerStats[];
export type QueueStatsLog = QueueLogs[];
export type QueueJob = AdminQueueJobsResponse[number];
export type UserWebhook = IWebhooksListResponse[number];
export type NoteReactionWithNote = Omit<UsersReactionsResponse[number], 'note'> & {
	note: Note;
};
export type MetaClientOptions = {
	entrancePageStyle: 'classic' | 'simple';
	showActivitiesForVisitor?: boolean;
	showTimelineForVisitor?: boolean;
};

type UpstreamAdminMetaExtras = {
	clientOptions?: Partial<MetaClientOptions> | null;
	googleAnalyticsMeasurementId?: string | null;
	ugcVisibilityForVisitor?: 'all' | 'local' | 'none';
	showRoleBadgesOfRemoteUsers?: boolean;
	enableRemoteNotesCleaning?: boolean;
	remoteNotesCleaningExpiryDaysForEachNotes?: number;
	remoteNotesCleaningMaxProcessingDurationInMinutes?: number;
	sensitiveMediaDetectionApiUrl?: string | null;
	sensitiveMediaDetectionApiKey?: string | null;
	sensitiveMediaDetectionTimeout?: number | null;
	sensitiveMediaDetectionMaxImagesPerRequest?: number | null;
	urlPreviewAllowRedirect?: boolean;
	urlPreviewSensitiveList?: string[] | null;
	signToActivityPubGet?: boolean;
	proxyRemoteFiles?: boolean;
	allowExternalApRedirect?: boolean;
	singleUserMode?: boolean;
};

export type AdminMetaResponse = AutogenAdminMetaResponse & UpstreamAdminMetaExtras;
export type AdminUpdateMetaRequest = AutogenAdminUpdateMetaRequest & UpstreamAdminMetaExtras;
export type Ad = AutogenAd & { isSensitive?: boolean };
export type AdminAdCreateRequest = AutogenAdminAdCreateRequest & { isSensitive?: boolean };
export type AdminAdUpdateRequest = AutogenAdminAdUpdateRequest & { isSensitive?: boolean };
export type AdminAnnouncementsListResponse = Array<AutogenAdminAnnouncementsListResponse[number] & {
	display?: 'dialog' | 'normal' | 'banner';
	forExistingUsers?: boolean;
	silence?: boolean;
	needConfirmationToRead?: boolean;
	autoArchiveAt?: string | null;
	userId?: string | null;
	isActive?: boolean;
}>;
export type AdminAnnouncementsCreateRequest = AutogenAdminAnnouncementsCreateRequest & {
	autoArchiveAt?: number | null;
};
export type AdminAnnouncementsUpdateRequest = AutogenAdminAnnouncementsUpdateRequest & {
	autoArchiveAt?: number | null;
	isActive?: boolean;
};
export type AdminEmojiListRemoteResponse = Array<AutogenAdminEmojiListRemoteResponse[number] & {
	license?: string | null;
}>;
export type Channel = AutogenChannel & { isMuting?: boolean };
export type ChatRoom = AutogenChatRoom & { invitationExists?: boolean };
export type MeDetailed = AutogenMeDetailed & {
	followApprovalLocalSeconds?: number | null;
	followApprovalRemoteSeconds?: number | null;
};

// sync with backend src/queue/const.ts
export const QUEUE_TYPES = [
	'daemon',
	'system',
	'endedPollNotification',
	'deliver',
	'inbox',
	'db',
	'relationship',
	'objectStorage',
	'userWebhookDeliver',
	'systemWebhookDeliver',
	'scheduleNotePost',
	'backgroundTask',
] as const;

export type QueueType = typeof QUEUE_TYPES[number];

export type EmojiAdded = {
	emoji: EmojiDetailed
};

export type EmojiUpdated = {
	emojis: EmojiDetailed[]
};

export type EmojiDeleted = {
	emojis: EmojiDetailed[]
};

export type AnnouncementCreated = {
	announcement: Announcement;
};

export type SignupRequest = {
	reason?: string | null;
	username: string;
	password: string;
	host?: string;
	invitationCode?: string;
	emailAddress?: string;
	'hcaptcha-response'?: string | null;
	'g-recaptcha-response'?: string | null;
	'turnstile-response'?: string | null;
	'm-captcha-response'?: string | null;
	'frc-captcha-solution'?: string | null;
	'testcaptcha-response'?: string | null;
};

export type SignupResponse = MeDetailed & {
	token: string;
};

export type SignupPendingRequest = {
	code: string;
};

export type SignupPendingResponse = { pendingApproval: true } | {
	pendingApproval?: false;
	id: User['id'],
	i: string,
};

export type SigninFlowRequest = {
	username: string;
	password?: string;
	token?: string;
	credential?: AuthenticationResponseJSON;
	'hcaptcha-response'?: string | null;
	'g-recaptcha-response'?: string | null;
	'turnstile-response'?: string | null;
	'm-captcha-response'?: string | null;
	'frc-captcha-solution'?: string | null;
	'testcaptcha-response'?: string | null;
};

export type SigninFlowResponse = {
	finished: true;
	id: User['id'];
	i: string;
} | {
	finished: false;
	next: 'captcha' | 'password' | 'totp';
} | {
	finished: false;
	next: 'passkey';
	authRequest: PublicKeyCredentialRequestOptionsJSON;
};

export type SigninWithPasskeyRequest = {
	credential?: AuthenticationResponseJSON;
	context?: string;
};

export type SigninWithPasskeyInitResponse = {
	option: PublicKeyCredentialRequestOptionsJSON;
	context: string;
};

export type SigninWithPasskeyResponse = {
	signinResponse: SigninFlowResponse & { finished: true };
};

type Values<T extends Record<PropertyKey, unknown>> = T[keyof T];

export type PartialRolePolicyOverride = Partial<{ [k in keyof RolePolicies]: Omit<Values<Role['policies']>, 'value'> & { value: RolePolicies[k] } }>;

type ExportCompletedNotification = Notification & { type: 'exportCompleted' };
type ImportCompletedNotification = Notification & { type: 'importCompleted' };

export const exportEntityName = (i18n: any) => ({
	antenna: i18n.ts.antennas,
	blocking: i18n.ts.blockedUsers,
	clip: i18n.ts.clips,
	customEmoji: i18n.ts.customEmojis,
	favorite: i18n.ts.favorites,
	following: i18n.ts.following,
	muting: i18n.ts.mutedUsers,
	note: i18n.ts.notes,
	userList: i18n.ts.lists,
} as const satisfies Record<ExportCompletedNotification['exportedEntity'], string>);

export const importEntityName = (i18n: any) => (exportEntityName(i18n) satisfies Record<ImportCompletedNotification['importedEntity'], string>);
