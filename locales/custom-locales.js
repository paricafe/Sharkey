/** @type {Record<string, any>} */
export const customLocales = {
	"en-US": {
		"cancelFollowRequestConfirm": "Are you sure that you want to cancel your follow request to {name}?",
		"rejectFollowRequestConfirm": "Are you sure that you want to reject the follow request from {name}?",
		"selectClip": "Select a clip",
		"preprocessing": "Preparing...",
		"uploadNFiles": "Upload {n} files",
		"readAllChatMessages": "Mark all messages as read",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "\"{x}\" is turned on. Would you like to turn off synchronization and switch modes manually?",
		"unselectFolder": "Deselect folder",
		"dropHereToUpload": "Drop files here to upload",
		"uploadFolderDeletionConfirm": "This folder is designated as the default upload destination. If you delete it, this designation will be removed, and files will be uploaded to the root directory instead.",
		"showMediaListByGridInWideArea": "Display the media list in a grid when the screen width is wide",
		"newNote": "New Note",
		"notificationSoundSettings": "Notification sound settings",
		"removeFromAntenna": "Remove from this antenna",
		"removeNoteFromAntennaConfirm": "Are you sure you want to remove this note from {name}?",
		"disableShowingAnimatedImages_caption": "If animated images do not play even if this setting is disabled, it may be due to browser or OS accessibility settings, power-saving settings, or similar factors.",
		"needToRestartServerToApply": "A Misskey restart is required to reflect the change.",
		"cannotUploadBecauseUnallowedFileType": "Unable to upload due to unauthorized file type.",
		"cannotUploadBecauseNoSuchFolder": "The upload destination folder cannot be found. Please check the default upload destination settings.",
		"pleaseAllowPushNotification": "Please enable push notifications in your browser",
		"browserPushNotificationDisabled": "Failed to acquire permission to send notifications",
		"browserPushNotificationDisabledDescription": "You do not have permission to send notifications from {serverName}. Please allow notifications in your browser settings and try again.",
		"cannotPreview": "Could not preview",
		"custom": "Custom",
		"usersSearchNotAvailable": "User search is not available.",
		"showRoleBadgesOfRemoteUsers": "Display the role badges assigned to remote users",
		"notifyUsers": "Users with post notifications enabled",
		"emailVerificationFailedError": "A problem occurred while verifying your email address. The link may have expired.",
		"cannotSelectSensitiveMedia": "You can't select sensitive media",
		"cannotSelectSensitiveMediaDescription": "If you are seeing this error even though you did not manually mark the content as sensitive, it may have been flagged as sensitive by an automated detection.\nIf the content does not violate server rules, please remove the sensitive flag from the file and try again.",
		"draft": "Drafts",
		"draftsAndScheduledNotes": "Drafts and scheduled notes",
		"preferenceSyncConflictChoiceMerge": "Merge",
		"advice": "Advice",
		"realtimeMode": "Real-time mode",
		"turnItOn": "Turn on",
		"turnItOff": "Turn off",
		"emojiMute": "Mute emoji",
		"emojiUnmute": "Unmute emoji",
		"muteX": "Mute {x}",
		"unmuteX": "Unmute {x}",
		"abort": "Abort",
		"tip": "Tips & Tricks",
		"redisplayAllTips": "Show all “Tips & Tricks” again",
		"hideAllTips": "Hide all \"Tips & Tricks\"",
		"defaultImageCompressionLevel": "Default image compression level",
		"defaultImageCompressionLevel_description": "Lower level preserves image quality but increases file size.<br>Higher level reduce file size, but reduce image quality.",
		"defaultCompressionLevel": "Default compression level",
		"defaultCompressionLevel_description": "Lower compression preserves quality but increases file size.<br>Higher compression reduces file size but lowers quality.",
		"inMinutes": "Minute(s)",
		"inDays": "Day(s)",
		"safeModeEnabled": "Safe mode is enabled",
		"pluginsAreDisabledBecauseSafeMode": "All plugins are disabled because safe mode is enabled.",
		"customCssIsDisabledBecauseSafeMode": "Custom CSS is not applied because safe mode is enabled.",
		"themeIsDefaultBecauseSafeMode": "While safe mode is active, the default theme is used. Disabling safe mode will revert these changes.",
		"thankYouForTestingBeta": "Thank you for helping us test the beta version!",
		"createUserSpecifiedNote": "Create a direct note",
		"scheduleToPostOnX": "Scheduled to note on {x}",
		"scheduledToPostOnX": "Note is scheduled for {x}",
		"schedule": "Schedule",
		"scheduled": "Scheduled",
		"widgets": "Widgets",
		"deviceInfo": "Device information",
		"deviceInfoDescription": "When making technical inquiries, including the following information may help resolve the issue.",
		"youAreAdmin": "You are admin",
		"frame": "Frame",
		"presets": "Preset",
		"zeroPadding": "Zero padding",
		"nothingToConfigure": "No configurable options available",
		"viewRenotedChannel": "Show renoted channel",
		"previewingTheme": "Previewing theme",
		"previewingThemeRestore": "Restore",
		"accessToken": "Access Token",
		"chooseEmojiPalette": "Choose emoji palette",
		"addToEmojiPalette": "Add to emoji palette",
		"emojiPaletteAlreadyAddedConfirm": "This emoji is already included in this emoji palette. Do you want to add it again?",
		"append": "Append to end",
		"prepend": "Append to beginning",
		"urlPreviewSensitiveList": "URL to restrict thumbnail display",
		"urlPreviewSensitiveListDescription": "Use spaces to specify AND conditions, and line breaks to specify OR conditions. Enclose text in slashes to use regular expressions. If a match is found, the thumbnail will be hidden.",
		"pixelatedZoom": "Pixelated Zoom",
		"_imageEditing": {
			"_vars": {
				"caption": "File caption",
				"filename": "Filename",
				"filename_without_ext": "Filename without extension",
				"year": "Year of photography",
				"month": "Month of photogrphy",
				"day": "Date of photography",
				"hour": "Time the photo was taken (hour)",
				"minute": "Time the photo was taken (minute)",
				"second": "Time the photo was taken (second)",
				"camera_model": "Camera Name",
				"camera_lens_model": "Lens model",
				"camera_mm": "Focal length",
				"camera_mm_35": "Focal length (in 35 mm format)",
				"camera_f": "Aperture (f-number)",
				"camera_s": "Shutter speed",
				"camera_iso": "ISO",
				"gps_lat": "Latitude",
				"gps_long": "Longitude"
			}
		},
		"_imageFrameEditor": {
			"title": "Edit frame",
			"tip": "You can decorate images by adding labels that include frames and metadata.",
			"header": "Header",
			"footer": "Footer",
			"borderThickness": "Frame width",
			"labelThickness": "Label width",
			"labelScale": "Label scale",
			"centered": "Centered",
			"captionMain": "Caption (Big)",
			"captionSub": "Caption (Small)",
			"availableVariables": "Supported variables",
			"withQrCode": "QR Code",
			"backgroundColor": "Background color",
			"textColor": "Text color",
			"font": "Font",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "Discard unsaved changes?",
			"failedToLoadImage": "Failed to load image"
		},
		"_compression": {
			"_quality": {
				"high": "High quality",
				"medium": "Medium quality",
				"low": "Low quality"
			},
			"_size": {
				"large": "Large size",
				"medium": "Medium size",
				"small": "Small size"
			}
		},
		"_order": {
			"newest": "Newest First",
			"oldest": "Oldest First"
		},
		"_chat": {
			"youAreNotAMemberOfThisRoomButInvited": "You are not a participant in this room, but you have received an invitation. Please accept the invitation to join.",
			"doYouAcceptInvitation": "Do you accept the invitation?"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "Display placeholders for high quality images",
			"uiAnimations": "UI Animations",
			"realtimeMode_description": "Establishes a connection with the server and updates content in real time. This may increase traffic and memory consumption.",
			"contentsUpdateFrequency": "Frequency of content retrieval",
			"contentsUpdateFrequency_description": "The higher the value the more the content updates but it lowers the performance and increases the traffic and memory consumption.",
			"contentsUpdateFrequency_description2": "When real-time mode is on, content is updated in real time regardless of this setting.",
			"showUrlPreview": "Show URL preview",
			"showAvailableReactionsFirstInNote": "Show available reactions at the top.",
			"showPageTabBarBottom": "Show page tab bar at the bottom",
			"emojiPaletteBanner": "You can register presets as palettes to display prominently in the emoji picker or customize the appearance of the picker.",
			"enableAnimatedImages": "Enable animated images",
			"settingsPersistence_title": "Persistence of Settings",
			"settingsPersistence_description1": "Enabling setting persistence prevents configuration information from being lost.",
			"settingsPersistence_description2": "It may not be possible to enable this depending on the environment.",
			"autoplayEmbededPlayerOfUrlPreview": "Automatically play embedded players in URL previews",
			"expandUrlPreviewAutomatically": "Automatically expand URL previews"
		},
		"_preferencesProfile": {
			"manageProfiles": "Manage Profiles",
			"shareSameProfileBetweenDevicesIsNotRecommended": "We do not recommend sharing the same profile across multiple devices.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "If there are settings you wish to synchronize across multiple devices, enable the “Synchronize across multiple devices” option individually for each device."
		},
		"_preferencesBackup": {
			"forceBackup": "Force a backup of settings"
		},
		"_followApproval": {
			"groupTitle": "Follow approvals",
			"inactiveDescription": "Since all follow requests will require approval, time-based settings will not apply. If you disable the follow approval, the following settings will apply once again.",
			"title": "Require approval for follows from newly created accounts",
			"autoAcceptDescription": "Even if you have set your account to require approval for new followers, or if you have configured it to hold follow requests from new accounts, follow requests from users you are already following will be automatically approved.",
			"description": "Follows from users who have not yet met the specified duration requirement will be held as follow requests. This does not affect existing followers. If automatic approval is enabled for a user you follow, that user will be automatically approved.",
			"local": "Follows from local users",
			"localDescription": "Account age is determined by the length of time that has passed since the account was created on this server.",
			"remote": "Follows from remote servers",
			"remoteDescription": "The age of an account is determined by the length of time since this server first recognized it, not by the date and time it was created on the originating server.",
			"useDefault": "Use default settings (currently disabled)",
			"custom": "Specified time period",
			"period": "Age of accounts requiring approval",
			"unit": "Unit",
			"invalidPeriod": "The period is invalid. Enter a duration of 1 second or longer, within the allowable range."
		},
		"_announcement": {
			"autoArchiveAt": "Date for automatic archiving",
			"autoArchiveAtDescription": "This announcement will be automatically archived after the specified date and time. If left blank, it will not be automatically archived.",
			"autoArchiveAtMustBeInFuture": "The date must be set to a point in the future."
		},
		"_serverSettings": {
			"remoteNotesCleaning": "Automatic cleanup of remote notes",
			"remoteNotesCleaning_description": "When enabled, unused and outdated remote notes will be periodically cleaned up to prevent database bloat.",
			"remoteNotesCleaningMaxProcessingDuration": "Maximum cleanup processing time",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Minimum days to retain notes",
			"singleUserMode": "Single user mode",
			"singleUserMode_description": "If you are the only user of this server, enabling this mode will optimize its performance.",
			"signToActivityPubGet": "Sign ActivityPub GET requests",
			"signToActivityPubGet_description": "Normally, this should be enabled. Disabling it may improve issues related to federation, but on the other hand it could disable federation towards some other servers.",
			"proxyRemoteFiles": "Proxy remote files",
			"proxyRemoteFiles_description": "When enabled, the server will proxy and serve remote files. This is useful for generating image thumbnails and protecting user privacy.",
			"allowExternalApRedirect": "Allow redirects for queries via ActivityPub",
			"allowExternalApRedirect_description": "If enabled, other servers can query third-party content through this server but this may result in content spoofing.",
			"userGeneratedContentsVisibilityForVisitor": "Visibility of user-generated content to guests",
			"userGeneratedContentsVisibilityForVisitor_description": "This is useful for preventing problems caused by inappropriate remote content that is not well moderated from being unintentionally published on the Internet via your own server.",
			"userGeneratedContentsVisibilityForVisitor_description2": "Unconditionally publishing all content on the server to the Internet, including remote content received by the server is risky. This is especially important for guests who are unaware of the distributed nature of the content, as they may mistakenly believe that even remote content is content created by users on the server.",
			"restartServerSetupWizardConfirm_title": "Restart server setup wizard?",
			"restartServerSetupWizardConfirm_text": "Some current settings will be reset.",
			"entrancePageStyle": "Entrance page style",
			"showTimelineForVisitor": "Show timeline",
			"showActivitiesForVisitor": "Show activities",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Everything is public",
				"localOnly": "Only local content is published, remote content is kept private",
				"none": "Everything is private"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize_caption": "Reverse proxies, CDNs, and other front-end components may have their own configuration settings.",
				"maxFileSize_caption2": "The maximum file size setting for the entire server is {max}. To allow uploading files larger than this, please adjust this setting in the Misskey configuration file.",
				"canSearchUsers": "User search",
				"canCreateChannel": "Allow creating channels",
				"uploadableFileTypes": "Uploadable file types",
				"uploadableFileTypes_caption": "Specifies the allowed MIME/file types. Multiple MIME types can be specified by separating them with a new line, and wildcards can be specified with an asterisk (*). (e.g., image/*)",
				"uploadableFileTypes_caption2": "Some files types might fail to be detected. To allow such files, add {x} to the specification.",
				"noteDraftLimit": "Number of possible drafts of server notes",
				"scheduledNoteLimit": "Maximum number of simultaneous scheduled notes",
				"watermarkAvailable": "Watermark function",
				"canEditNote": "Edit notes",
				"canImportNotes": "Import notes"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "The detection of sensitive media has been offloaded to an external service (sensitive-detector). To use this feature, you must set up a separate service and configure the connection details provided below. If no connection details are configured, no detection will be performed (it will be treated as non-sensitive).",
			"apiUrl": "Detection service endpoint URL",
			"apiUrlDescription": "The base URL for the sensitive-detector service (e.g., http://localhost:3009). If you are connecting to a service on a private network, please allow the target network in the allowedPrivateNetworks setting in the configuration file. If you are using a proxy, please also configure proxyBypassHosts. If left blank, sensitive media detection will not be performed.",
			"apiKey": "API key",
			"apiKeyDescription": "Enter this if authentication (Bearer token) is configured on the detector service. If it is not configured, please leave it blank.",
			"timeout": "Timeout (Milliseconds)",
			"timeoutDescription": "Timeout duration for each judgment request.",
			"maxImagesPerRequest": "Max images per request",
			"maxImagesPerRequestDescription": "Maximum number of images that can be sent in a single request when processing multi-frame at once, such as videos. Any images exceeding this limit will be split and sent sequentially. Please ensure this is set to not exceed the maxParts setting (default: 10) on the detector service. If it exceeds this limit, all items in that chunk will be treated as non-sensitive."
		},
		"_theme": {
			"copyThemeCode": "Copy theme code"
		},
		"_time": {
			"month": "Month(s)"
		},
		"_auth": {
			"alreadyAuthorized": "This application already has access permission."
		},
		"_widgetOptions": {
			"showHeader": "Show header",
			"transparent": "Make background transparent",
			"height": "Height",
			"_button": {
				"colored": "Colored"
			},
			"_clock": {
				"size": "Size",
				"thickness": "Needle thickness",
				"thicknessThin": "Thin",
				"thicknessMedium": "Normal",
				"thicknessThick": "Thick",
				"graduations": "Dial markings",
				"graduationDots": "Dot",
				"graduationArabic": "Arabic numbers",
				"fadeGraduations": "Fade the scale",
				"sAnimation": "Second hand animation",
				"sAnimationElastic": "Real",
				"sAnimationEaseOut": "Smooth",
				"twentyFour": "24 Hour Format",
				"labelTime": "Time",
				"labelTz": "Timezone",
				"labelTimeAndTz": "Time and time zone",
				"timezone": "Timezone",
				"showMs": "Show Miliseconds",
				"showLabel": "Show Label"
			},
			"_jobQueue": {
				"sound": "Play Sounds"
			},
			"_rss": {
				"url": "RSS Feed Url",
				"refreshIntervalSec": "Update interval (in seconds)",
				"maxEntries": "Maximum number of items to display"
			},
			"_rssTicker": {
				"shuffle": "Random display order",
				"duration": "Banner scroll speed (in seconds)",
				"reverse": "Scroll in the opposite direction"
			},
			"_birthdayFollowings": {
				"period": "Duration"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "There are files that have not been uploaded, do you want to discard them and close the form?",
			"uploaderTip": "The file has not yet been uploaded. From the file menu, you can rename, crop images, watermark and compress or uncompress the file. Files are automatically uploaded when you publish a note.",
			"showHowToUse": "Show how to use this form",
			"_howToUse": {
				"content_title": "Body",
				"content_description": "Enter the content you wish to post here.",
				"toolbar_title": "Toolbars",
				"toolbar_description": "You can attach files or poll, add annotations or hashtags, and insert emojis or mentions.",
				"account_title": "Account menu",
				"account_description": "You can switch between accounts for posting, or view a list of drafts and scheduled posts saved to your account.",
				"visibility_title": "Visibility",
				"visibility_description": "You can configure the visibility of your notes.",
				"menu_title": "Menu",
				"menu_description": "You can save current content to drafts, schedule posts, set reactions, and perform other actions.",
				"submit_title": "Post button",
				"submit_description": "Post your notes by pressing this button. You can also post using Ctrl + Enter / Cmd + Enter."
			}
		},
		"_notification": {
			"scheduledNotePostFailed": "Failed to post scheduled note",
			"_types": {
				"scheduledNotePostFailed": "Scheduled note failed"
			}
		},
		"_deck": {
			"showHowToUse": "Show how to use this UI",
			"_howToUse": {
				"addColumn_title": "Add column",
				"addColumn_description": "You can select and add column types.",
				"settings_title": "UI Settings",
				"settings_description": "You can configure detailed settings for the deck UI.",
				"switchProfile_title": "Profile Switching",
				"switchProfile_description": "You can save UI layouts as profiles and switch between them at any time."
			},
			"_columns": {
				"clip": "Clip"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "Clear queue",
			"promoteQueue": "Promote queue",
			"approve": "Approved",
			"decline": "Registration declined"
		},
		"_fileViewer": {
			"usage": "Used"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "Hide URL preview thumbnails",
				"description": "URL preview thumbnail images will no longer be loaded."
			},
			"_disableUrlPreview": {
				"title": "Disable URL preview",
				"description": "Disables the URL preview function. Unlike thumbnail images, this function reduces the loading of the linked information itself."
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "Allow URL preview redirection",
			"allowRedirectDescription": "If a URL has a redirection set, you can enable this feature to follow the redirection and display a preview of the redirected content. Disabling this will save server resources, but redirected content will not be displayed."
		},
		"_bootErrors": {
			"otherOption4": "Launch Misskey in safe mode"
		},
		"_search": {
			"postFrom": "Date posted from",
			"postTo": "Date posted to"
		},
		"_serverSetupWizard": {
			"installCompleted": "Misskey installation is now complete!",
			"firstCreateAccount": "To begin, create an administrator account.",
			"accountCreated": "Administrator account has been created!",
			"serverSetting": "Server Settings",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "This wizard makes it easier to configure the server settings.",
			"settingsYouMakeHereCanBeChangedLater": "The settings that were changed via this wizard can be adjusted later.",
			"howWillYouUseMisskey": "How will you use Misskey?",
			"_use": {
				"single": "Single User server",
				"single_description": "Use it alone as your own server.",
				"single_youCanCreateMultipleAccounts": "Multiple accounts can be created as needed, even when operated as a single user server.",
				"group": "Group server",
				"group_description": "Invite other trusted users to use it with more than one user.",
				"open": "Public server",
				"open_description": "Allow anyone to register."
			},
			"openServerAdvice": "Accepting a large number of unknown users involves risk. We recommend that you operate with a reliable moderation system to handle any problems.",
			"openServerAntiSpamAdvice": "To prevent your server from becoming a stepping stone for spam, you should also pay close attention to security by enabling anti-bot functions such as reCAPTCHA.",
			"howManyUsersDoYouExpect": "How many users do you expect?",
			"_scale": {
				"small": "Less than 100 (small scale)",
				"medium": "More than 100 and less than 1000 users (medium size)",
				"large": "More than 1000 (Large scale)"
			},
			"largeScaleServerAdvice": "Large servers may require advanced infrastructure knowledge, such as load balancing and database replication.",
			"doYouConnectToFediverse": "Do you want to connect to the Fediverse?",
			"doYouConnectToFediverse_description1": "When connected to a network of distributed servers (Fediverse) content can be exchanged with other servers.",
			"doYouConnectToFediverse_description2": "Connecting with the Fediverse is also called \"federation\"",
			"youCanConfigureMoreFederationSettingsLater": "Advanced settings such as specifying federated servers can be configured later.",
			"remoteContentsCleaning": "Automatic cleanup of received contents",
			"remoteContentsCleaning_description": "Federation may result in a continuous inflow of content. Enabling automatic cleanup will remove outdated and unreferenced content from the server to save storage.",
			"adminInfo": "Administrator information",
			"adminInfo_description": "Sets the administrator information used to receive inquiries.",
			"adminInfo_mustBeFilled": "Must be entered if public server or federation is on.",
			"followingSettingsAreRecommended": "The following settings are recommended",
			"applyTheseSettings": "Apply these settings",
			"skipSettings": "Skip settings",
			"settingsCompleted": "Setup is now complete!",
			"settingsCompleted_description": "Thank you for your time. Now that everything is ready, you can start using the server right away.",
			"settingsCompleted_description2": "The server settings can be changed from the “Control Panel”",
			"donationRequest": "Donation Request",
			"_donationRequest": {
				"text1": "Misskey is a free software developed by volunteers.",
				"text2": "We would appreciate your support so that we can continue to develop this software further into the future.",
				"text3": "There are also special benefits for supporters!"
			}
		},
		"_uploader": {
			"editImage": "Edit Image",
			"compressedToX": "Compressed to {x}",
			"savedXPercent": "Saving {x}%",
			"abortConfirm": "Some files have not been uploaded, do you want to abort?",
			"doneConfirm": "Some files have not been uploaded, do you want to continue anyway?",
			"maxFileSizeIsX": "The maximum file size that can be uploaded is {x}",
			"allowedTypes": "Uploadable file types",
			"tip": "The file has not yet been uploaded so this dialog allows you to confirm, rename, compress, and crop the file before uploading. When ready, you can start uploading by pressing the “Upload” button."
		},
		"_clientPerformanceIssueTip": {
			"title": "Performance tips",
			"makeSureDisabledAdBlocker": "Disable your adblocker",
			"makeSureDisabledAdBlocker_description": "Adblockers can affect performance, please make sure that adblockers are not enabled by your system or browser features/extensions.",
			"makeSureDisabledCustomCss": "Disable custom CSS",
			"makeSureDisabledCustomCss_description": "Overriding styles can affect performance. Please make sure that custom CSS or extensions that override styles are not enabled.",
			"makeSureDisabledAddons": "Disable extensions",
			"makeSureDisabledAddons_description": "Some extensions may interfere with client behavior and affect performance. Please disable your browser extensions and see if this improves the situation."
		},
		"_clip": {
			"tip": "Clip is a feature that allows you to organize your notes."
		},
		"_userLists": {
			"tip": "Lists can contain any user you specify when creating, the created list can then be displayed as a timeline showing only the specified users."
		},
		"watermark": "Watermark",
		"defaultPreset": "Default Preset",
		"_watermarkEditor": {
			"tip": "A watermark, such as credit information, can be added to the image.",
			"quitWithoutSaveConfirm": "Discard unsaved changes?",
			"driveFileTypeWarn": "This file is not supported",
			"driveFileTypeWarnDescription": "Choose an image file",
			"title": "Edit Watermark",
			"cover": "Cover everything",
			"repeat": "spread all over",
			"preserveBoundingRect": "Adjust to prevent overflow when rotating",
			"opacity": "Opacity",
			"scale": "Size",
			"text": "Text",
			"qr": "QR Code",
			"position": "Position",
			"margin": "Margin",
			"type": "Type",
			"image": "Images",
			"advanced": "Advanced",
			"angle": "Angle",
			"stripe": "Stripes",
			"stripeWidth": "Line width",
			"stripeFrequency": "Lines count",
			"polkadot": "Polkadot",
			"checker": "Checker",
			"polkadotMainDotOpacity": "Opacity of the main dot",
			"polkadotMainDotRadius": "Size of the main dot",
			"polkadotSubDotOpacity": "Opacity of the secondary dot",
			"polkadotSubDotRadius": "Size of the secondary dot",
			"polkadotSubDotDivisions": "Number of sub-dots.",
			"leaveBlankToAccountUrl": "Leave blank to use account URL",
			"failedToLoadImage": "Failed to load image"
		},
		"_imageEffector": {
			"title": "Effects",
			"addEffect": "Add Effects",
			"discardChangesConfirm": "Are you sure you want to leave? You have unsaved changes.",
			"failedToLoadImage": "Failed to load image",
			"_fxs": {
				"chromaticAberration": "Chromatic Aberration",
				"glitch": "Glitch",
				"mirror": "Mirror",
				"invert": "Invert Colors",
				"grayscale": "Grayscale",
				"blur": "Blur",
				"pixelate": "Pixelate",
				"vignette": "Vignette",
				"bloom": "Bloom",
				"colorAdjust": "Color Correction",
				"colorClamp": "Color Compression",
				"colorClampAdvanced": "Color Compression (Advanced)",
				"distort": "Distortion",
				"threshold": "Binarize",
				"zoomLines": "Saturated lines",
				"stripe": "Stripes",
				"polkadot": "Polkadot",
				"checker": "Checker",
				"blockNoise": "Block Noise",
				"tearing": "Tearing",
				"fill": "Fill"
			},
			"_fxProps": {
				"angle": "Angle",
				"scale": "Size",
				"size": "Size",
				"radius": "Radius",
				"samples": "Sample count",
				"offset": "Position",
				"color": "Color",
				"opacity": "Opacity",
				"additiveBlend": "Additive blend",
				"normalize": "Normalize",
				"amount": "Amount",
				"lightness": "Lighten",
				"contrast": "Contrast",
				"hue": "Hue",
				"brightness": "Brightness",
				"saturation": "Saturation",
				"max": "Maximum",
				"min": "Minimum",
				"direction": "Direction",
				"phase": "Phase",
				"frequency": "Frequency",
				"strength": "Strength",
				"glitchChannelShift": "Channel shift",
				"seed": "Seed value",
				"redComponent": "Red component",
				"greenComponent": "Green component",
				"blueComponent": "Blue component",
				"threshold": "Threshold",
				"centerX": "Center X",
				"centerY": "Center Y",
				"density": "Density",
				"zoomLinesOutlineThickness": "Outline shadow thickness",
				"zoomLinesMaskSize": "Center diameter",
				"circle": "Circular"
			}
		},
		"drafts": "Drafts",
		"_drafts": {
			"select": "Select Draft",
			"cannotCreateDraftAnymore": "The number of drafts that can be created has been exceeded.",
			"cannotCreateDraft": "You cannot create a draft with this content.",
			"delete": "Delete Draft",
			"deleteAreYouSure": "Delete draft?",
			"noDrafts": "No drafts",
			"replyTo": "Reply to {user}",
			"quoteOf": "Citation to {user}'s note",
			"postTo": "Posting to {channel}",
			"saveToDraft": "Save to Draft",
			"restoreFromDraft": "Restore from Draft",
			"restore": "Restore",
			"listDrafts": "List of Drafts",
			"schedule": "Schedule note",
			"listScheduledNotes": "Scheduled notes list",
			"cancelSchedule": "Cancel schedule"
		},
		"qr": "QR Code",
		"_qr": {
			"showTabTitle": "Display",
			"readTabTitle": "Scan",
			"shareTitle": "{name} {acct}",
			"shareText": "Follow me on the Fediverse!",
			"chooseCamera": "Choose camera",
			"cannotToggleFlash": "Unable to toggle flashlight",
			"turnOnFlash": "Turn on flashlight",
			"turnOffFlash": "Turn off flashlight",
			"startQr": "Resume QR code reader",
			"stopQr": "Stop QR code reader",
			"noQrCodeFound": "No QR code found",
			"scanFile": "Scan image from device",
			"raw": "Text",
			"mfm": "MFM"
		},
		"_pwaInstall": {
			"installToHomeScreen": "Install Web App",
			"installGuideTitle": "How to install Web App",
			"iosSafariGuide": "Tap the Share button at the bottom (or top on iPad), then select \"Add to Home Screen\".",
			"iosOtherGuide": "Use your browser's Share menu to select \"Add to Home Screen\", or copy the link and open it in Safari.",
			"androidManualGuide": "Open the browser menu (⋮) and select \"Install app\" or \"Add to Home screen\".",
			"inAppBrowserGuide": "In-app browsers cannot install directly. Open this page in Safari or your system browser from the top-right menu.",
			"copyUrl": "Copy link",
			"urlCopied": "Link copied",
			"installedSuccess": "Added to Home Screen"
		},
		"_mfm": {
			"intro": "MFM is a markup language used by Misskey, Sharkey, Firefish, Akkoma and other software. You can explore the available MFM syntax here.",
			"dummy": "Welcome to Pari Cafe",
			"mention": "Mention",
			"mentionDescription": "Mention a user with an at sign followed by the username.",
			"hashtag": "Hashtag",
			"hashtagDescription": "Add a hashtag with a hash sign followed by text.",
			"link": "Link",
			"linkDescription": "Display any text as a link to a URL.",
			"bold": "Bold",
			"boldDescription": "Emphasize text by making it bold.",
			"small": "Small",
			"smallDescription": "Display content in smaller, lighter text.",
			"center": "Center",
			"centerDescription": "Center the content.",
			"inlineCode": "Inline code",
			"inlineCodeDescription": "Display code inline.",
			"blockCode": "Code block",
			"blockCodeDescription": "Display multiple lines of code in a syntax-highlighted block.",
			"quote": "Quote",
			"quoteDescription": "Display the content as a quote.",
			"emoji": "Custom emoji",
			"emojiDescription": "Display a custom emoji by surrounding its name with colons.",
			"search": "Search",
			"searchDescription": "Display a search box with a preset query.",
			"flip": "Flip",
			"flipDescription": "Flip the content horizontally or vertically.",
			"jelly": "Jelly animation",
			"jellyDescription": "Make the content wobble like jelly.",
			"tada": "Tada animation",
			"tadaDescription": "Give the content a celebratory tada animation.",
			"jump": "Jump animation",
			"jumpDescription": "Make the content jump.",
			"bounce": "Bounce animation",
			"bounceDescription": "Make the content bounce.",
			"shake": "Shake animation",
			"shakeDescription": "Make the content shake.",
			"twitch": "Twitch animation",
			"twitchDescription": "Make the content twitch rapidly.",
			"spin": "Spin animation",
			"spinDescription": "Make the content spin.",
			"x2": "Large",
			"x2Description": "Display the content in large text.",
			"x3": "Very large",
			"x3Description": "Display the content in even larger text.",
			"x4": "Extra large",
			"x4Description": "Display the content in extra-large text.",
			"blur": "Blur",
			"blurDescription": "Blur the content and reveal it when the pointer hovers over it.",
			"font": "Font",
			"fontDescription": "Set the font used to display the content.",
			"rainbow": "Rainbow",
			"rainbowDescription": "Display the content in rainbow colors.",
			"sparkle": "Sparkle",
			"sparkleDescription": "Add sparkling particles to the content.",
			"rotate": "Rotate",
			"rotateDescription": "Rotate the content by the specified angle.",
			"position": "Position",
			"positionDescription": "Move the content by the specified amount.",
			"scale": "Scale",
			"scaleDescription": "Enlarge or shrink the content by the specified amount.",
			"foreground": "Text color",
			"foregroundDescription": "Change the text color.",
			"background": "Background color",
			"backgroundDescription": "Change the background color.",
			"plain": "Plain text",
			"plainDescription": "Disable all MFM effects inside the content."
		},
		"_signup": {
			"emailSent": "A confirmation email has been sent to your email address ({email}). Please click the included link within 30 minutes to complete account creation.",
			"approvalPending": "The account has been created and is pending approval.",
			"reasonInfo": "Please enter the reason you want to join this server.",
			"backToRules": "Back to rules",
			"emailAddressOptionalInfo": "You may enter an email address to receive approval result notifications (optional). It will not be made public.",
			"completeRegistration": "Complete registration",
			"backToHome": "Back to home",
			"trySignupAgain": "Sign up again",
			"noAccountYet": "Do not have an account yet?",
			"copyInviteLink": "Copy invite link",
			"passwordGuidance": "Use a longer password mixing uppercase and lowercase letters, numbers, and symbols.",
			"showPassword": "Show password",
			"hidePassword": "Hide password",
			"reasonTooLong": "Please enter 1000 characters or fewer",
			"captchaLoadFailed": "Failed to load CAPTCHA. Check your network or ad blocker and try again.",
			"homeTimelineEmptyHint": "You are not following anyone yet, or there are no notes to show on your home timeline.",
			"viewLocalTimeline": "View local timeline",
			"_missing": {
				"invitationCode": "Please enter an invitation code",
				"username": "Please enter an available username",
				"email": "Please enter an available email address",
				"password": "Please enter a password",
				"passwordRetype": "Passwords do not match",
				"reason": "Please enter your reason for joining",
				"reasonTooLong": "Reason must be 1000 characters or fewer",
				"captcha": "Please complete the CAPTCHA verification"
			},
			"_errors": {
				"captchaFailed": "CAPTCHA verification failed. Please try again.",
				"invitationCodeInvalid": "The invitation code is invalid.",
				"invitationCodeUsed": "This invitation code has already been used.",
				"invitationCodeExpired": "This invitation code has expired.",
				"invitationCodeLocked": "This invitation code is currently reserved for a pending registration. Check your email or try again in 30 minutes.",
				"usernameUnavailable": "This username is unavailable. Please try another one.",
				"emailUnavailable": "This email address is unavailable.",
				"emailSendFailed": "Failed to send the confirmation email. Please try again later.",
				"reasonTooLong": "Reason must be 1000 characters or fewer.",
				"linkExpired": "The confirmation link has expired (30 minutes). Please sign up again.",
				"linkInvalid": "The confirmation link is invalid or has already been used."
			}
		},
		"_permissions": {
			"write:admin:approve-user": "Approve account registrations",
			"write:admin:decline-user": "Decline account registrations"
		},
		"allowClickingNotifications": "Allow clicking popup notifications",
		"approvals": "Approvals",
		"registerApproveConfirm": "Do you approve the registration?",
		"registerApproveConfirmDescription": "This action cannot be undone. After approval, an email will be sent to this user confirming their registration.",
		"approvalRequiredForSignup": "Require approval for account registration",
		"signupPendingApprovals": "Account registration approvals",
		"pendingUserApprovals": "There are users awaiting approval.",
		"approveAccount": "Approve",
		"denyAccount": "Deny and delete account",
		"approved": "Approved",
		"notApproved": "Not approved",
		"approvalStatus": "Approval status",
		"approvalRequiredToRegister": "This server currently requires registration approval. Please provide a reason for joining; only approved applicants can register.",
		"registerReason": "Reason for registration",
		"registerHasNotBeenApprovedYet": "Your registration has not been approved yet. Please try again later. If you provided an email address during registration, you will be notified by email once your registration is approved.",
		"registerApprovalEmailRecommended": "Requiring an email address for account registration is strongly recommended so applicants can be notified when their registration is approved.",
		"pariMisskeyAbout": "Pari Cafe uses a customized version of Misskey.",
		"timeTravel": "Time travel",
		"timeTravelDescription": "Show notes posted before the specified date and time.",
		"undoPostForm": "Undo",
		"clearPostForm": "Clear",
		"pariPlusInfo": "Misskey customized with Pari Plus!",
		"pariPlusSystemSettings": "Pari Plus! system settings",
		"pariPlusNoteSettings": "Pari Plus! note settings",
		"pariPlusAppearanceSettings": "Pari Plus! appearance settings",
		"pariPlusFontPicker": "Default font",
		"enableRenderingOptimization": "Enable rendering optimization",
		"enableTranslateButton": "Show the translation button on notes",
		"showDetailTimeWhenHover": "Show the exact time when hovering over a note's timestamp",
		"noteClickToOpen": "Click a note to open its details",
		"enableFallbackReactButton": "Show the fallback reaction button",
		"enableMFMCheatsheet": "Show the MFM cheat sheet in the post form",
		"enableUndoClearPostForm": "Show undo and clear buttons in the post form",
		"collapseNotesRepliedTo": "Collapse the preview of the note being replied to",
		"alwaysCollapseRenotes": "Always collapse renotes",
		"collapseEverything": "Collapse all notes",
		"collapseEverythingDescription": "When enabled, all notes are collapsed and can be expanded by clicking them.",
		"disableReactionsViewer": "Hide emoji reactions on notes",
		"collapsedUnexpectedLangs": "Collapse notes in unexpected languages",
		"emojiAutoSpacing": "Automatically add spaces when inserting emoji",
		"renderEmojiInPostForm": "Render custom emojis in the post editor",
		"renderEmojiInPostFormDescription": "Display custom emojis as images directly in the post editor instead of :shortcode: text.",
		"clickToShowInstanceTickerWindow": "Click an instance ticker to show instance information",
		"autoSpacing": "Automatic spacing",
		"autoSpacingDescription": "Use your browser to add visual spacing between CJK characters and letters or numbers.",
		"defaultLike": "Default like reaction",
		"_dataRequest": {
			"label": "Data export",
			"title": "Request account data",
			"warn": "You can request your data only once every 3 days.",
			"text": "When your data is ready to download, a notification will be sent to the email address registered to this account.",
			"button": "Request export"
		},
		"pakki": "Pakki",
		"_pakki": {
			"betaNotice": "Pakki UI is currently in beta.",
			"commandPalettePlaceholder": "Search pages or actions...",
			"openFullComposer": "Open full editor",
			"quickJump": "Quick jump",
			"noResults": "No matching items",
			"toggleTheme": "Toggle theme",
			"wideView": "Wide view",
			"fullscreenEditor": "Edit in full screen",
			"exitFullscreenEditor": "Exit full screen",
			"openSandbox": "Open in sandbox",
			"directOpen": "Open directly",
			"sandboxDetails": "Scripts are off. The site can still see your IP.",
			"sandboxLabel": "Isolated browsing in {instance}",
			"sandboxUnavailable": "This page can’t be shown in the sandbox.",
			"copyLinkFailed": "Couldn’t copy the link. Select the address to copy it.",
			"preferenceSyncToggleFailed": "Could not change the sync setting. Try again.",
			"preferenceSyncSaveFailed": "Saved on this device. Changes haven’t synced yet.",
			"expandThread": "Load earlier posts",
			"cancelThreadLoad": "Cancel loading",
			"retryThreadLoad": "Retry loading posts",
			"collapseThread": "Collapse thread",
			"startConversation": "Start conversation",
			"selectParticipantsHint": "Select one or more users (local or federated)",
			"groupNameOptional": "Group name (for local rooms)",
			"createGroupConfirmRemote": "Remote users cannot join local rooms or view past room history. Create a new cross-instance group DM with the current members instead?",
			"groupMembers": "Members",
			"pendingInvitations": "Pending room invitations",
			"mentionListLabel": "Mentioned users",
			"hapticFeedback": "Haptic feedback",
			"hapticFeedbackHint": "Feel a light tap when switching bottom tabs, pressing and holding, reordering, liking a post or picking an emoji. On iPhone, tapping a different bottom tab can give feedback. Holding a post opens the menu without vibration.",
			"pakkiFontSetting": "Font",
			"pakkiFontRcmd": "Pakki RCMD",
			"pakkiFontReading": "Text",
			"pakkiFontInterface": "UI",
			"pakkiFontSystemStack": "System UI + system language fonts",
			"pakkiFontFallback": "Missing fonts are replaced with available alternatives.",
			"pakkiFontSample": "A little rain outside, and Blue in Green on the turntable.",
			"pakkiFontSerif": "Pakki Serif",
			"pakkiFontSans": "Pakki Sans",
			"pakkiFontSystem": "System default",
			"pakkiContrastSetting": "Pakki contrast",
			"pakkiContrastHigh": "High",
			"pakkiContrastMedium": "Medium",
			"pakkiContrastLow": "Low",
			"expandCollapsedNotes": "Show {n} replies",
			"expandCollapsedNotesOne": "Show 1 reply",
			"collapseCollapsedNotes": "Hide {n} replies",
			"collapseCollapsedNotesOne": "Hide 1 reply",
			"expandMoreBranches": "{n} more branches",
			"expandMoreBranchesOne": "1 more branch",
			"collapseMoreBranches": "Hide {n} branches",
			"collapseMoreBranchesOne": "Hide 1 branch",
			"viewBranchReplies": "View {n} replies in this branch",
			"viewBranchRepliesOne": "View 1 reply in this branch",
			"mediaBuffered": "{percent}% buffered",
			"mediaSeek": "Seek",
			"mediaPlay": "Play",
			"mediaPause": "Pause",
			"mediaMute": "Mute",
			"mediaUnmute": "Unmute",
			"previous": "Previous",
			"moveUp": "Move up",
			"moveDown": "Move down",
			"moveUpItem": "Move up {n}",
			"moveDownItem": "Move down {n}",
			"safeMode": "Safe Mode",
			"enableStackingRouterView": "Enable stacking router view",
			"enableFolderPageView": "Enable folder page view",
			"enableWebTranslatorApi": "Enable in-browser translator API",
			"axisPosition": "{axis} position",
			"importSource": "Origin",
			"apiConsole": "API console",
			"apiDoc": "API doc",
			"testWebhookEvent": "Test {event}",
			"botBadge": "Bot",
			"rawData": "Raw",
			"userSuspended": "Suspended",
			"userSilenced": "Silenced",
			"welcomeToMisskey": "Welcome to Misskey!",
			"testCaptchaAlt": "Test CAPTCHA",
			"testCaptchaPassed": "Test captcha passed!",
			"testCaptchaPrompt": "Type \"ai-chan-kawaii\" to pass captcha",
			"submit": "Submit",
			"games": "Games",
			"invalidUrl": "Invalid URL",
			"adsByHost": "Ads by {host}",
			"titleCopy": "{title} (copy)",
			"apiEndpoint": "Endpoint",
			"apiParams": "Params (JSON or JSON5)",
			"apiWithCredential": "With credential",
			"apiResponse": "Response",
			"notAUser": "Not a user",
			"misskeyLogoAlt": "Misskey Logo",
			"themeSwatchBackground": "Background {color}",
			"themeSwatchAccent": "Accent {color}",
			"themeSwatchText": "Text {color}",
			"stateShown": "Shown",
			"stateHidden": "Hidden",
			"playPresetOmikuji": "Omikuji",
			"playPresetQuiz": "Quiz",
			"playPresetTimelineViewer": "Timeline viewer",
			"pleaseSaveFirst": "Please save",
			"apRequestsInboxReceived": "AP Requests: inboxReceived",
			"apRequestsDeliverSucceeded": "AP Requests: deliverSucceeded",
			"apRequestsDeliverFailed": "AP Requests: deliverFailed",
			"activeUsersHeatmap": "Active users heatmap",
			"retentionRate": "Retention rate",
			"federationSub": "Sub",
			"federationPub": "Pub",
			"statusWithValue": "Status: {status}",
			"treasure": "Treasure",
			"specialThanks": "Special thanks",
			"wellKnownResources": "Well-known resources",
			"refreshRequested": "Refresh requested",
			"refreshMetadata": "Refresh metadata",
			"reversiCell": "Cell {x},{y}",
			"reversiSquare": "Square {pos}",
			"clickCookie": "Click cookie",
			"cookieAlt": "Cookie",
			"clicksCount": "Clicks: {count}",
			"bubbleGameNext": "NEXT",
			"gameOver": "Game Over",
			"bubbleModeNormal": "NORMAL",
			"bubbleModeSquare": "SQUARE",
			"bubbleModeYen": "YEN",
			"bubbleModeSweets": "SWEETS",
			"devBuild": "DEV BUILD",
			"adminLastPosted": "Last posted",
			"adminOwner": "Uploaded by",
			"adminUserId": "User ID",
			"adminMismatch": "The input does not match.",
			"adminIpFirstSeen": "The date shows when this IP address was first recorded.",
			"adminCopyId": "Copy ID",
			"adminCopyJson": "Copy JSON",
			"adminAnnouncement": "New announcement",
			"adminEmoji": "New emoji",
			"adminDecoration": "New decoration",
			"adminHeaders": "Headers",
			"adminSelectMode": "Select mode",
			"adminSelectAll": "Select all",
			"adminSetCategory": "Set category",
			"adminSetTag": "Set tag",
			"adminAddTag": "Add tag",
			"adminRemoveTag": "Remove tag",
			"adminSetLicense": "Set License",
			"adminUpdatedFrom": "Updated from",
			"adminUpdatedTo": "Updated through",
			"adminFirstPage": "First page",
			"adminPreviousPage": "Previous page",
			"adminNextPage": "Next page",
			"adminLastPage": "Last page",
			"adminHeatmap": "Heatmap",
			"adminHeatmapSource": "Heatmap source",
			"adminDeliver": "Deliver",
			"adminInbox": "Inbox",
			"adminDeliverQueue": "Deliver queue",
			"adminInboxQueue": "Inbox queue",
			"adminErrored": "Errored instances",
			"adminProcess": "Process",
			"adminWaiting": "Waiting",
			"adminFailed": "Failed",
			"adminLatest": "Latest",
			"adminData": "Data",
			"adminResult": "Result",
			"adminAttempts": "Attempts",
			"adminAttempt": "Attempt",
			"adminProgress": "Progress",
			"adminSpent": "Spent",
			"adminProcessedAt": "Processed at",
			"adminFinishedAt": "Finished at",
			"adminFailedReason": "Failed reason",
			"adminCreated": "Created",
			"adminProcessed": "Processed",
			"adminRead": "Read",
			"adminWrite": "Write",
			"adminUptime": "Uptime",
			"adminClientsBlocked": "Clients: Blocked",
			"adminClientsConnected": "Clients: Connected",
			"adminMemoryPeak": "Memory: Peak",
			"adminMemoryTotal": "Memory: Total",
			"adminMemoryUsed": "Memory: Used",
			"adminInbound": "In",
			"adminOutFail": "Out: Fail",
			"adminOutSuccess": "Out: Succ",
			"adminApRequests": "AP Requests",
			"adminEmailValidation": "Active Email Validation",
			"adminUseVerify": "Use Verifymail.io API",
			"adminUseTrueMail": "Use TrueMail API",
			"adminBannedDomains": "Banned Email Domains",
			"adminBannedList": "Banned Email Domains List",
			"adminLogIp": "Log IP address",
			"adminRemoteCleaning": "Remote note cleanup (experimental)",
			"adminMeasurement": "Measurement ID",
			"adminAuthKey": "Auth Key",
			"adminProAccount": "Pro account",
			"adminTrueMailInstance": "TrueMail API Instance",
			"adminSetup": "Server setup wizard",
			"adminOpenSetup": "Open setup wizard",
			"adminPublicKey": "Public key",
			"adminPrivateKey": "Private key",
			"adminAccessKey": "Access key",
			"adminSecretKey": "Secret key",
			"adminForm": "Form",
			"adminSize": "Size",
			"adminCloudflareDocs": "Cloudflare Docs",
			"adminRole": "New Role",
			"adminSystemWebhook": "SystemWebhook",
			"adminDeepL": "DeepL Translation",
			"adminTestEmail": "Test email",
			"adminTestBody": "This is a test email.",
			"adminJobs": "Jobs",
			"adminMime": "MIME type",
			"adminPublicUrl": "Public URL",
			"adminOriginalUrl": "Original URL",
			"adminTestCaptcha": "Test CAPTCHA",
			"adminPathStyle": "Force path-style URLs",
			"adminClientDistribution": "Client & UI distribution",
			"adminUiEdition": "Web / PWA UI edition",
			"adminAccessPlatform": "Access platform (Web / PWA / App)",
			"adminClassicVue": "Classic Vue",
			"adminPlatformWeb": "Web",
			"adminPlatformPwa": "PWA",
			"adminPlatformApp": "App",
			"adminWindow10m": "10m",
			"adminWindow24h": "24h",
			"adminWindow7d": "7d",
			"adminDualUiUsers": "Dual UI",
			"adminPakkiInPwa": "Pakki in PWA",
			"adminClientStatsFootnote": "Excludes bots · App includes Misskey & Mastodon clients · Deduplicated by local user"
		},
		"_eventTab": {
			"sectionTitle": "Timeline Event Tab",
			"sectionDescription": "Pin a seasonal event or year-in-review tab at the leftmost position of the timeline.",
			"enabled": "Show event tab",
			"eventId": "Event ID",
			"eventIcon": "Icon",
			"defaultTabLabel": "Event",
			"eventTitle": "Display title (tooltip / screen reader)",
			"localOnly": "Local users only",
			"iconSparkle": "Four-pointed star (✦)",
			"iconCake": "Cake",
			"iconGift": "Gift",
			"iconConfetti": "Confetti",
			"presetRecap2026": "Pari Cafe 2026 Year in Review (recap-2026)"
		},
		"_recap": {
			"tabTitle": "Pari Cafe {year} Recap",
			"coverLead": "{days} days with Pari Cafe. Relive your {year} highlights.",
			"enterButton": "Open my {year}",
			"loading": "Brewing your {year} recap…",
			"loadFailed": "Failed to load your recap",
			"retry": "Retry",
			"exit": "Exit",
			"shareButton": "Share to Timeline",
			"downloadPng": "Download HD PNG"
		},
		"editHistory": "Edit history",
		"narrowVisibilityConfirmWarn": "Narrowing visibility cannot be undone. Copies already federated to remote servers may not reflect this change (delete the note to retract it). Continue?",
		"editPollResetVotesConfirmWarn": "Changing poll choices or multiple-vote mode will reset all existing votes (previous results remain recorded in edit history). Continue?",
		"_emojiPalette": {
			"showRandomEmojis": "Show random emojis"
		}
	},
	"zh-CN": {
		"cancelFollowRequestConfirm": "要取消申请关注{name}吗？",
		"rejectFollowRequestConfirm": "要拒绝{name}的关注申请吗？",
		"selectClip": "选择便签",
		"preprocessing": "准备中",
		"uploadNFiles": "上传 {n} 个文件",
		"readAllChatMessages": "将所有消息标记为已读",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "“{x}” 已开启。要关闭同步并手动切换模式吗？",
		"unselectFolder": "取消全选文件夹",
		"dropHereToUpload": "将文件拖动到这里来上传",
		"uploadFolderDeletionConfirm": "此目录已指定为默认上传目录。删除后文件将被上传至根目录。",
		"showMediaListByGridInWideArea": "在宽屏上并排显示媒体列表",
		"newNote": "新帖子",
		"notificationSoundSettings": "设置通知声音",
		"removeFromAntenna": "从此天线中删除",
		"removeNoteFromAntennaConfirm": "要从「{name}」中删除此帖子吗？",
		"disableShowingAnimatedImages_caption": "如果即使禁用了此设置，动态图像仍无法播放，可能是由于浏览器或操作系统的辅助功能设置、省电设置或其他因素所致。",
		"needToRestartServerToApply": "需要重启服务才能应用更改。",
		"cannotUploadBecauseUnallowedFileType": "因文件类型被禁止而无法上传。",
		"cannotUploadBecauseNoSuchFolder": "无法上传到目标目录。请确认默认上传目录的设置。",
		"pleaseAllowPushNotification": "请在浏览器中启用推送通知",
		"browserPushNotificationDisabled": "未能获取发送通知的权限",
		"browserPushNotificationDisabledDescription": "{serverName}无权限发送通知。请在浏览器设置中允许通知后重新尝试。",
		"cannotPreview": "无法预览",
		"custom": "自定义",
		"usersSearchNotAvailable": "用户检索不可用",
		"showRoleBadgesOfRemoteUsers": "显示远程用户的角色徽章",
		"notifyUsers": "已开启发帖通知的用户",
		"emailVerificationFailedError": "确认电子邮件时出现错误。链接可能已过期。",
		"cannotSelectSensitiveMedia": "无法选择敏感媒体",
		"cannotSelectSensitiveMediaDescription": "若并未自行设为敏感媒体却仍出现此错误，则可能是自动判定将其归类为敏感媒体。如果依服务器规则其并非敏感媒体，则可解除设置再试一次。",
		"draft": "草稿",
		"draftsAndScheduledNotes": "草稿和定时发送",
		"preferenceSyncConflictChoiceMerge": "合并",
		"scrollToClose": "滑动并关闭",
		"advice": "建议",
		"realtimeMode": "实时模式",
		"turnItOn": "开启",
		"turnItOff": "关闭",
		"emojiMute": "屏蔽表情符号",
		"emojiUnmute": "取消屏蔽表情符号",
		"muteX": "隐藏{x}",
		"unmuteX": "取消对{x}的隐藏",
		"abort": "中止",
		"tip": "提示和技巧",
		"redisplayAllTips": "重新显示所有 “提示和技巧”",
		"hideAllTips": "隐藏所有的 “提示与技巧”",
		"defaultImageCompressionLevel": "默认图像压缩等级",
		"defaultImageCompressionLevel_description": "较低的等级可以保持画质，但会增加文件大小。<br>较高的等级可以减少文件大小，但相对应的画质将会降低。",
		"defaultCompressionLevel": "默认压缩等级",
		"defaultCompressionLevel_description": "较低的等级可以保持质量，但会增加文件大小。<br>较高的等级可以减少文件大小，但相对应的质量将会降低。",
		"inMinutes": "分钟",
		"inDays": "天",
		"safeModeEnabled": "已启用安全模式",
		"pluginsAreDisabledBecauseSafeMode": "因启用了安全模式，所有插件均已被禁用。",
		"customCssIsDisabledBecauseSafeMode": "因启用了安全模式，无法应用自定义 CSS。",
		"themeIsDefaultBecauseSafeMode": "启用安全模式时将使用默认主题。关闭安全模式后将还原。",
		"thankYouForTestingBeta": "感谢您协助测试 beta 版！",
		"createUserSpecifiedNote": "提及该用户并发帖",
		"scheduleToPostOnX": "预定在 {x} 发出",
		"scheduledToPostOnX": "已预定在 {x} 发出",
		"schedule": "定时",
		"scheduled": "定时",
		"widgets": "小工具",
		"deviceInfo": "设备信息",
		"deviceInfoDescription": "咨询技术问题时，将以下信息一并发送有助于解决问题。",
		"youAreAdmin": "你是管理员",
		"frame": "边框",
		"presets": "预设值",
		"zeroPadding": "填充 0",
		"nothingToConfigure": "没有项目",
		"viewRenotedChannel": "查看转帖所属频道",
		"previewingTheme": "正在预览主题",
		"previewingThemeRestore": "还原",
		"accessToken": "访问令牌",
		"chooseEmojiPalette": "选择表情符号选择器",
		"addToEmojiPalette": "添加至表情符号选择器",
		"emojiPaletteAlreadyAddedConfirm": "此表情符号已存在于此表情符号选择器中。要再次添加吗？",
		"append": "加到最后",
		"prepend": "加到最前",
		"urlPreviewSensitiveList": "限制显示缩略图的 URL",
		"urlPreviewSensitiveListDescription": "AND 条件用空格分隔，OR 条件用换行符分隔，正则表达式用斜线包裹。成功匹配则不再显示缩略图。",
		"pixelatedZoom": "像素画放大模式",
		"_imageEditing": {
			"_vars": {
				"caption": "文件标题",
				"filename": "文件名称",
				"filename_without_ext": "不带扩展名的文件名",
				"year": "拍摄年",
				"month": "拍摄月",
				"day": "拍摄日",
				"hour": "拍摄时间（时）",
				"minute": "拍摄时间（分）",
				"second": "拍摄时间（秒）",
				"camera_model": "相机名称",
				"camera_lens_model": "镜头型号",
				"camera_mm": "焦距",
				"camera_mm_35": "焦距（35mm等效）",
				"camera_f": "光圈",
				"camera_s": "快门速度",
				"camera_iso": "ISO",
				"gps_lat": "纬度",
				"gps_long": "经度"
			}
		},
		"_imageFrameEditor": {
			"title": "编辑边框",
			"tip": "您可以通过添加包含边框和元数据的标签来装饰图片。",
			"header": "顶栏",
			"footer": "页脚",
			"borderThickness": "边框宽度",
			"labelThickness": "标签宽度",
			"labelScale": "标签比例",
			"centered": "居中",
			"captionMain": "标题（大）",
			"captionSub": "标题（小）",
			"availableVariables": "可修改的变量",
			"withQrCode": "二维码",
			"backgroundColor": "背景颜色",
			"textColor": "文本颜色",
			"font": "字体",
			"fontSerif": "衬线字体",
			"fontSansSerif": "无衬线字体",
			"quitWithoutSaveConfirm": "放弃未保存的更改？",
			"failedToLoadImage": "图片加载失败"
		},
		"_compression": {
			"_quality": {
				"high": "高质量",
				"medium": "中质量",
				"low": "低质量"
			},
			"_size": {
				"large": "大",
				"medium": "中",
				"small": "小"
			}
		},
		"_order": {
			"newest": "从新到旧",
			"oldest": "从旧到新"
		},
		"_chat": {
			"youAreNotAMemberOfThisRoomButInvited": "您尚未加入此群组，但已收到加入邀请。请接受邀请加入。",
			"doYouAcceptInvitation": "要接受邀请吗？"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "显示高质量图像的占位符",
			"uiAnimations": "UI 动效",
			"enableSyncThemesBetweenDevices": "在设备间同步已安装的主题",
			"realtimeMode_description": "与服务器建立连接并实时更新内容。将会增加流量和电池消耗。",
			"contentsUpdateFrequency": "内容获取频率",
			"contentsUpdateFrequency_description": "设置越高，内容更新越实时，但性能会降低，并且会消耗更多的流量和电池。",
			"contentsUpdateFrequency_description2": "当实时模式开启时，无论此设置如何，内容都会实时更新。",
			"showUrlPreview": "显示 URL 预览",
			"showAvailableReactionsFirstInNote": "在顶部显示可用的回应",
			"showPageTabBarBottom": "在下方显示页面标签栏",
			"emojiPaletteBanner": "可以将固定显示在表情符号选择器中的预设注册为调色板，也可以自定义表情符号选择器的显示方式。",
			"enableAnimatedImages": "启用动态图像",
			"settingsPersistence_title": "设置持久化",
			"settingsPersistence_description1": "启用设置持久化可防止设置信息丢失。",
			"settingsPersistence_description2": "根据环境不同，有可能无法开启。",
			"autoplayEmbededPlayerOfUrlPreview": "自动播放 URL 预览嵌入的播放器",
			"expandUrlPreviewAutomatically": "自动展开 URL 预览"
		},
		"_preferencesProfile": {
			"manageProfiles": "管理配置文件",
			"shareSameProfileBetweenDevicesIsNotRecommended": "不建议在多个设备间共用同一个配置文件。",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "若想在多个设备间同步某些设置，请为每个设置打开 “多设备间同步” 选项。"
		},
		"_preferencesBackup": {
			"forceBackup": "强制备份设置"
		},
		"_followApproval": {
			"groupTitle": "批准关注请求",
			"inactiveDescription": "因为所有的关注请求都需要批准，因此按时间段设置的规则将不再生效。关闭「关注请求需要批准」后下面的设置将重新生效。",
			"title": "新账户的关注请求需要批准",
			"autoAcceptDescription": "就算开启了「关注请求需要批准」或「新账户的关注请求需要批准」，您已关注的账户的关注请求将被自动批准。",
			"description": "注册未达指定时长的账户的关注将作为关注请求予以保留。这不影响现有的关注者。已开启「自动允许我关注的人的关注请求」的话，对方的关注请求将被自动批准。",
			"local": "从本地用户发来的关注",
			"localDescription": "以本服务器的账户注册时间来计算时长。",
			"remote": "从远程用户发来的关注",
			"remoteDescription": "不是以远程服务器上的注册时间，而是以本服务器最初认知到这个账户的时间来计算时长。",
			"useDefault": "使用默认值（当前为无效）",
			"custom": "指定时间段",
			"period": "批准所需注册时长",
			"unit": "单位",
			"invalidPeriod": "输入的时间不正确。请在可输入的范围内输入 1 秒以上的时间。"
		},
		"_announcement": {
			"autoArchiveAt": "自动存档时间",
			"autoArchiveAtDescription": "当超过指定的时间时，此通知将自动存档。留空则不自动存档。",
			"autoArchiveAtMustBeInFuture": "请指定晚于当前时间的值。"
		},
		"_serverSettings": {
			"remoteNotesCleaning": "自动清理远程投稿",
			"remoteNotesCleaning_description": "启用后，将自动清理已无法找到的旧的远程投稿，可减缓数据库的增长。",
			"remoteNotesCleaningMaxProcessingDuration": "最长清理持续时间",
			"remoteNotesCleaningExpiryDaysForEachNotes": "最短帖子保留期限",
			"singleUserMode": "单用户模式",
			"singleUserMode_description": "若此服务器只有自己使用，开启此模式将最佳化性能。",
			"signToActivityPubGet": "对 GET 请求签名",
			"signToActivityPubGet_description": "通常情况下请保持启用。若遇到联邦通信方面的问题，将其关闭可能会有所改善，但另一方面有可能会造成无法通信。",
			"proxyRemoteFiles": "代理远程文件",
			"proxyRemoteFiles_description": "如果启用，远程服务器的文件将由代理提供。可有效保护图像预览缩略图的生成与用户隐私。",
			"allowExternalApRedirect": "允许通过 ActivityPub 重定向查询",
			"allowExternalApRedirect_description": "启用时，将允许其它服务器通过此服务器查询第三方内容，但有可能导致内容欺骗。",
			"userGeneratedContentsVisibilityForVisitor": "用户生成内容对非用户的可见性",
			"userGeneratedContentsVisibilityForVisitor_description": "对于防止诸如难以管理的不适当的远程内容通过自己的服务器意外地在互联网上公开等问题很有用。",
			"userGeneratedContentsVisibilityForVisitor_description2": "包含服务器接收到的远程内容在内，无条件将服务器上的所有内容公开在互联网上存在风险。特别是对去中心化的特性不是很了解的访问者有可能将远程服务器上的内容误认为是在此服务器内生成的，需要特别留意。",
			"restartServerSetupWizardConfirm_title": "要重新开始服务器初始设定向导吗？",
			"restartServerSetupWizardConfirm_text": "当前的部分设置将被重置。",
			"entrancePageStyle": "入口页面样式",
			"showTimelineForVisitor": "显示时间线",
			"showActivitiesForVisitor": "显示活动",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "全部公开",
				"localOnly": "仅公开本地内容，隐藏远程内容",
				"none": "全部隐藏"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize_caption": "可能在反向代理或 CDN 等前端存在其它设定值。",
				"maxFileSize_caption2": "服务器整体的最大文件大小限制为 {max}。若要允许上传大于此限制的文件，请在 Misskey 配置文件中放宽此设置。",
				"canSearchUsers": "使用用户检索",
				"canCreateChannel": "创建频道",
				"uploadableFileTypes": "可上传的文件类型",
				"uploadableFileTypes_caption": "指定 MIME 类型。可用换行指定多个类型，也可以用星号（*）作为通配符。（如 image/*）",
				"uploadableFileTypes_caption2": "文件根据文件的不同，可能无法判断其类型。若要允许此类文件，请在指定中添加 {x}。",
				"noteDraftLimit": "可在服务器上创建的草稿数量",
				"scheduledNoteLimit": "可同时创建的定时帖子数量",
				"watermarkAvailable": "能否使用水印功能",
				"canEditNote": "编辑帖子",
				"canImportNotes": "允许导入帖子"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "检测敏感媒体已分离至外部服务 (sensitive-detector)。若要使用，需额外部署 Sidecar 服务，并设置下方的连接 URL。未设定时将不会进行检测（视为非敏感媒体）。",
			"apiUrl": "检测服务的连接 URL",
			"apiUrlDescription": "sensitive-detector 服务的 base URL（如：http://localhost:3009）。若是连接至部署在专用网络上的服务，请在配置文件中的 allowedPrivateNetworks 里允许目标网络。若是使用了代理，请一并设置 proxyBypassHosts。留空则不进行敏感媒体检测。",
			"apiKey": "API 密钥",
			"apiKeyDescription": "若服务端有设置验证（Bearer token）则填写，未设置则留空。",
			"timeout": "超时（毫秒）",
			"timeoutDescription": "此为单次检测请求的超时时长。",
			"maxImagesPerRequest": "单次检测请求最大图像数量",
			"maxImagesPerRequestDescription": "此为在检测动画等多帧图像时，单次请求中可发送的图像数量上限。超出此值时动画将被拆分并按序发送。请勿将此值设为超出 sensitive-detector 侧的 maxParts 的值（默认：10），否则对应的分块将全被视为非敏感媒体。"
		},
		"_theme": {
			"copyThemeCode": "复制主题代码"
		},
		"_time": {
			"month": "个月"
		},
		"_auth": {
			"alreadyAuthorized": "此应用已有访问许可。"
		},
		"_widgetOptions": {
			"showHeader": "显示标题",
			"transparent": "使背景透明",
			"height": "高度",
			"_button": {
				"colored": "彩色"
			},
			"_clock": {
				"size": "大小",
				"thickness": "指针宽度",
				"thicknessThin": "细",
				"thicknessMedium": "普通",
				"thicknessThick": "粗",
				"graduations": "表盘刻度",
				"graduationDots": "点",
				"graduationArabic": "阿拉伯数字",
				"fadeGraduations": "淡化表盘",
				"sAnimation": "秒针动效",
				"sAnimationElastic": "跳动",
				"sAnimationEaseOut": "平滑",
				"twentyFour": "24 小时制",
				"labelTime": "时间",
				"labelTz": "时区",
				"labelTimeAndTz": "时间和时区",
				"timezone": "时区",
				"showMs": "显示毫秒",
				"showLabel": "显示标签"
			},
			"_jobQueue": {
				"sound": "播放音效"
			},
			"_rss": {
				"url": "RSS 订阅源网址",
				"refreshIntervalSec": "更新间隔（秒）",
				"maxEntries": "最大显示个数"
			},
			"_rssTicker": {
				"shuffle": "随机顺序",
				"duration": "滚动速度（秒）",
				"reverse": "反方向滚动"
			},
			"_birthdayFollowings": {
				"period": "期限"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "还有一些文件尚未上传，要放弃上传并关闭窗口吗？",
			"uploaderTip": "文件尚未上传。您可以在文件菜单中设置重命名、裁剪图片、添加水印以及是否压缩等功能。文件将在帖子发布时自动上传。",
			"showHowToUse": "显示窗口说明",
			"_howToUse": {
				"content_title": "正文",
				"content_description": "在此输入要发布的内容。",
				"toolbar_title": "工具栏",
				"toolbar_description": "可在此添加文件和投票、设置注释和话题标签、插入表情符号和提及等。",
				"account_title": "账号菜单",
				"account_description": "可在此切换发帖用的账号、查看账户下保存的草稿及定时发送帖。",
				"visibility_title": "可见性",
				"visibility_description": "可在此设置帖子的公开范围。",
				"menu_title": "菜单",
				"menu_description": "可在此进行保存草稿、设置定时发帖、设置回应等其它操作。",
				"submit_title": "发帖按钮",
				"submit_description": "发布帖子。也可用 Ctrl + Enter / Cmd + Enter 来发帖。"
			}
		},
		"_notification": {
			"scheduledNotePostFailed": "定时帖子发布失败",
			"_types": {
				"scheduledNotePostFailed": "定时发送失败"
			}
		},
		"_deck": {
			"showHowToUse": "查看用户界面说明",
			"_howToUse": {
				"addColumn_title": "添加列",
				"addColumn_description": "可以选择要添加的列的类型。",
				"settings_title": "用户界面设置",
				"settings_description": "可以配置 Deck UI 的详细设置，",
				"switchProfile_title": "切换配置文件",
				"switchProfile_description": "将用户界面布局保存为配置文件，以便随时切换。"
			},
			"_columns": {
				"clip": "便签"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "清除队列",
			"promoteQueue": "重新执行队列中的任务",
			"approve": "已批准",
			"decline": "已拒绝注册"
		},
		"_fileViewer": {
			"usage": "使用"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "隐藏 URL 预览图",
				"description": "不再加载 URL 预览图。"
			},
			"_disableUrlPreview": {
				"title": "禁用 URL 预览",
				"description": "关闭 URL 预览功能。与预览缩略图不同，减少了链接信息的加载。"
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "允许预览目标的重定向",
			"allowRedirectDescription": "如果输入的 URL 被重定向，可设置是否跟随重定向目标并显示预览。禁用此选项将节省服务器资源，但重定向目标的内容将不会显示。"
		},
		"_bootErrors": {
			"otherOption4": "以安全模式启动 Misskey"
		},
		"_search": {
			"postFrom": "起始日期",
			"postTo": "终止日期"
		},
		"_serverSetupWizard": {
			"installCompleted": "Misskey 安装完成！",
			"firstCreateAccount": "首先，创建一个管理员帐户。",
			"accountCreated": "管理员账号已创建！",
			"serverSetting": "服务器设置",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "用此向导来轻松地以最佳方式配置服务器。",
			"settingsYouMakeHereCanBeChangedLater": "这里的设置在之后也能更改。",
			"howWillYouUseMisskey": "打算怎样使用 Misskey？",
			"_use": {
				"single": "单用户服务器",
				"single_description": "仅供自己使用的单人服务器",
				"single_youCanCreateMultipleAccounts": "使用单用户服务器模式使用时，也可以根据需要创建多个账号。",
				"group": "群组服务器",
				"group_description": "邀请其他可信用户一起使用的多人服务器",
				"open": "开放服务器",
				"open_description": "以容纳不限定数量的用户的模式运行"
			},
			"openServerAdvice": "容纳不限定数量的用户有风险。推荐建立能应对各种问题的强大的管理体制来运营。",
			"openServerAntiSpamAdvice": "为防止自己的服务器成为广告发信基地，请打开如 reCAPTCHA 等 Bot 防御功能，并谨慎关注安全性。",
			"howManyUsersDoYouExpect": "预计会有多少用户？",
			"_scale": {
				"small": "100 人以下（小规模）",
				"medium": "100 人以上 1000 人以下（中规模）",
				"large": "1000 人以上（大规模）"
			},
			"largeScaleServerAdvice": "运营大规模服务器可能需要高级基础设施知识，如负载均衡和数据库复制。",
			"doYouConnectToFediverse": "要加入 Fediverse 吗？",
			"doYouConnectToFediverse_description1": "若加入由分散性服务器所构成的网络（Fediverse），将能与其它服务器交换内容。",
			"doYouConnectToFediverse_description2": "接入 Fediverse 被称为 “联邦”。",
			"youCanConfigureMoreFederationSettingsLater": "可在之后进行如哪些服务器允许进行联邦交互等高级设置。",
			"remoteContentsCleaning": "自动清理传入内容",
			"remoteContentsCleaning_description": "开启联邦互通后，服务器将持续接收大量内容。打开自动清理后，将自动删除无法找到的旧内容，可节省存储空间。",
			"adminInfo": "管理员信息",
			"adminInfo_description": "设置用于接受询问的管理员信息。",
			"adminInfo_mustBeFilled": "开放服务器或启用了联邦的情况下必须输入。",
			"followingSettingsAreRecommended": "推荐以下设置",
			"applyTheseSettings": "使用此设置",
			"skipSettings": "跳过设置",
			"settingsCompleted": "设置完成！",
			"settingsCompleted_description": "辛苦了。设置已完成，可以立即开始使用服务器了。",
			"settingsCompleted_description2": "服务器的详细设置可在 “控制面板” 进行。",
			"donationRequest": "请求捐助",
			"_donationRequest": {
				"text1": "Misskey 是由志愿者开发的免费软件。",
				"text2": "为了今后也能继续开发，如果可以的话，请考虑一下捐助。",
				"text3": "也有面向支援者的特典！"
			}
		},
		"_uploader": {
			"editImage": "编辑图像",
			"compressedToX": "压缩 {x}",
			"savedXPercent": "节省了 {x}% 的空间",
			"abortConfirm": "还有未上传的文件，要中止吗？",
			"doneConfirm": "部分文件尚未上传，是否继续？",
			"maxFileSizeIsX": "可上传最大 {x} 的文件。",
			"allowedTypes": "可上传的文件类型",
			"tip": "文件尚未上传。在此对话框中，您可以进行上传前的确认、重命名、压缩和裁剪等操作。准备就绪后，点击 “上传” 按钮即可开始上传。"
		},
		"_clientPerformanceIssueTip": {
			"title": "如果觉得电池耗电过高",
			"makeSureDisabledAdBlocker": "请关闭广告拦截器",
			"makeSureDisabledAdBlocker_description": "广告拦截器会影响性能。请检查操作系统功能、浏览器功能或附加组件是否启用了广告拦截器。",
			"makeSureDisabledCustomCss": "请关闭自定义 CSS",
			"makeSureDisabledCustomCss_description": "覆盖样式可能会影响性能。请确保没有启用任何自定义 CSS 或覆盖样式的扩展。",
			"makeSureDisabledAddons": "请关闭扩展",
			"makeSureDisabledAddons_description": "某些扩展可能会干扰客户端的运行并影响性能。尝试禁用浏览器扩展并查看是否有改善。"
		},
		"_clip": {
			"tip": "便签功能可以将帖子合并在一起。"
		},
		"_userLists": {
			"tip": "可创建包含任意用户的列表。已创建的列表可作为时间线查看。"
		},
		"watermark": "水印",
		"defaultPreset": "默认预设",
		"_watermarkEditor": {
			"tip": "可在图像内增加包含作者等信息的水印。",
			"quitWithoutSaveConfirm": "放弃未保存的更改？",
			"driveFileTypeWarn": "不支持此文件",
			"driveFileTypeWarnDescription": "请选择图像文件",
			"title": "编辑水印",
			"cover": "覆盖所有",
			"repeat": "平铺",
			"preserveBoundingRect": "调整为旋转时不超出范围",
			"opacity": "不透明度",
			"scale": "大小",
			"text": "文本",
			"qr": "二维码",
			"position": "位置",
			"margin": "边距",
			"type": "类型",
			"image": "图片",
			"advanced": "高级",
			"angle": "角度",
			"stripe": "条纹",
			"stripeWidth": "线条宽度",
			"stripeFrequency": "线条数量",
			"polkadot": "波点",
			"checker": "检查",
			"polkadotMainDotOpacity": "主波点的不透明度",
			"polkadotMainDotRadius": "主波点的大小",
			"polkadotSubDotOpacity": "副波点的不透明度",
			"polkadotSubDotRadius": "副波点的大小",
			"polkadotSubDotDivisions": "副波点的数量",
			"leaveBlankToAccountUrl": "留空则为账户 URL",
			"failedToLoadImage": "图片加载失败"
		},
		"_imageEffector": {
			"title": "效果",
			"addEffect": "添加效果",
			"discardChangesConfirm": "丢弃当前设置并退出？",
			"failedToLoadImage": "图片加载失败",
			"_fxs": {
				"chromaticAberration": "色差",
				"glitch": "故障",
				"mirror": "镜像",
				"invert": "反转颜色",
				"grayscale": "黑白",
				"blur": "模糊",
				"pixelate": "马赛克",
				"vignette": "晕影",
				"bloom": "泛光",
				"colorAdjust": "色彩校正",
				"colorClamp": "颜色限制",
				"colorClampAdvanced": "颜色限制（高级）",
				"distort": "失真",
				"threshold": "二值化",
				"zoomLines": "集中线",
				"stripe": "条纹",
				"polkadot": "波点",
				"checker": "检查",
				"blockNoise": "块状噪点",
				"tearing": "撕裂",
				"fill": "填充"
			},
			"_fxProps": {
				"angle": "角度",
				"scale": "大小",
				"size": "大小",
				"radius": "半径",
				"samples": "采样数",
				"offset": "位置",
				"color": "颜色",
				"opacity": "不透明度",
				"additiveBlend": "叠加混合",
				"normalize": "标准化",
				"amount": "数量",
				"lightness": "浅色",
				"contrast": "对比度",
				"hue": "色调",
				"brightness": "亮度",
				"saturation": "饱和度",
				"max": "最大值",
				"min": "最小值",
				"direction": "方向",
				"phase": "相位",
				"frequency": "频率",
				"strength": "强度",
				"glitchChannelShift": "错位",
				"seed": "种子",
				"redComponent": "红色成分",
				"greenComponent": "绿色成分",
				"blueComponent": "蓝色成分",
				"threshold": "阈值",
				"centerX": "中心 X ",
				"centerY": "中心 Y",
				"density": "密度",
				"zoomLinesOutlineThickness": "线条阴影粗细",
				"zoomLinesMaskSize": "中心直径",
				"circle": "圆形"
			}
		},
		"drafts": "草稿",
		"_drafts": {
			"select": "选择草稿",
			"cannotCreateDraftAnymore": "已超过可创建的草稿数量。",
			"cannotCreateDraft": "此内容无法创建草稿。",
			"delete": "删除草稿",
			"deleteAreYouSure": "确认删除草稿吗？",
			"noDrafts": "没有草稿",
			"replyTo": "回复给 {user}",
			"quoteOf": "引用自 {user} 的帖子",
			"postTo": "向 {channel} 的投稿",
			"saveToDraft": "保存到草稿",
			"restoreFromDraft": "从草稿恢复",
			"restore": "恢复",
			"listDrafts": "草稿列表",
			"schedule": "定时发布",
			"listScheduledNotes": "定时发布列表",
			"cancelSchedule": "取消定时"
		},
		"qr": "二维码",
		"_qr": {
			"showTabTitle": "显示",
			"readTabTitle": "扫描",
			"shareTitle": "{name} {acct}",
			"shareText": "请在 Fediverse 上关注我！",
			"chooseCamera": "切换镜头",
			"cannotToggleFlash": "无法开关闪光灯",
			"turnOnFlash": "开启闪光灯",
			"turnOffFlash": "关闭闪光灯",
			"startQr": "重新打开二维码扫描器",
			"stopQr": "关闭扫码器",
			"noQrCodeFound": "未找到二维码",
			"scanFile": "从设备扫描图像",
			"raw": "文本",
			"mfm": "MFM"
		},
		"_pwaInstall": {
			"installToHomeScreen": "安装 Web App",
			"installGuideTitle": "如何安装 Web App",
			"iosSafariGuide": "点击屏幕底部（iPad 在顶部地址栏）的「分享」按钮，然后选择「添加到主屏幕」并点击「添加」。",
			"iosOtherGuide": "请在浏览器分享/菜单中选择「添加到主屏幕」，或复制链接后在 Safari 中打开安装。",
			"androidManualGuide": "请点击浏览器右上角菜单（⋮），选择「安装应用」或「添加到主屏幕」。",
			"inAppBrowserGuide": "当前在应用内置浏览器中，无法直接安装。请点击右上角菜单选择「在默认浏览器 / Safari 中打开」后再安装。",
			"copyUrl": "复制链接",
			"urlCopied": "链接已复制",
			"installedSuccess": "已添加到主屏幕"
		},
		"mute": "隐藏",
		"_mfm": {
			"intro": "MFM 是 Misskey、Sharkey、Firefish、Akkoma 等软件使用的标记语言。您可以在这里查看可用的 MFM 语法。",
			"dummy": "欢迎来到 Pari Cafe",
			"mention": "提及",
			"mentionDescription": "使用 @ 符号加用户名来提及用户。",
			"hashtag": "话题标签",
			"hashtagDescription": "使用 # 符号加文字来添加话题标签。",
			"link": "链接",
			"linkDescription": "将任意文字显示为指向指定 URL 的链接。",
			"bold": "粗体",
			"boldDescription": "将文字加粗以突出显示。",
			"small": "小字",
			"smallDescription": "以更小、更细的字体显示内容。",
			"center": "居中",
			"centerDescription": "将内容居中显示。",
			"inlineCode": "行内代码",
			"inlineCodeDescription": "在行内显示代码。",
			"blockCode": "代码块",
			"blockCodeDescription": "以带语法高亮的代码块显示多行代码。",
			"quote": "引用",
			"quoteDescription": "将内容显示为引用。",
			"emoji": "自定义表情",
			"emojiDescription": "使用冒号包围自定义表情的名称来显示该表情。",
			"search": "搜索",
			"searchDescription": "显示已填入搜索内容的搜索框。",
			"flip": "翻转",
			"flipDescription": "将内容水平或垂直翻转。",
			"jelly": "动画（果冻）",
			"jellyDescription": "为内容添加像果冻一样晃动的动画。",
			"tada": "动画（登场）",
			"tadaDescription": "为内容添加庆祝登场的动画。",
			"jump": "动画（跳跃）",
			"jumpDescription": "让内容跳跃。",
			"bounce": "动画（弹跳）",
			"bounceDescription": "让内容上下弹跳。",
			"shake": "动画（抖动）",
			"shakeDescription": "让内容抖动。",
			"twitch": "动画（抽动）",
			"twitchDescription": "让内容快速抽动。",
			"spin": "动画（旋转）",
			"spinDescription": "让内容持续旋转。",
			"x2": "大字",
			"x2Description": "将内容放大显示。",
			"x3": "更大的字",
			"x3Description": "将内容进一步放大显示。",
			"x4": "超大字",
			"x4Description": "将内容大幅放大显示。",
			"blur": "模糊",
			"blurDescription": "模糊显示内容，将鼠标指针移到内容上方时恢复清晰。",
			"font": "字体",
			"fontDescription": "设置显示内容时使用的字体。",
			"rainbow": "彩虹色",
			"rainbowDescription": "以彩虹色显示内容。",
			"sparkle": "闪光",
			"sparkleDescription": "为内容添加闪光粒子效果。",
			"rotate": "旋转",
			"rotateDescription": "将内容旋转指定角度。",
			"position": "位置",
			"positionDescription": "将内容移动指定距离。",
			"scale": "缩放",
			"scaleDescription": "按指定比例放大或缩小内容。",
			"foreground": "文字颜色",
			"foregroundDescription": "更改文字的颜色。",
			"background": "背景色",
			"backgroundDescription": "更改内容的背景色。",
			"plain": "纯文本",
			"plainDescription": "禁用内容中的所有 MFM 效果。"
		},
		"_signup": {
			"emailSent": "已将确认邮件发送至您输入的电子邮件地址 ({email})。请访问邮件中的链接以完成账号创建，链接有效期为 30 分钟。",
			"approvalPending": "账户已创建，正在等待审批。",
			"reasonInfo": "请输入您想加入此服务器的理由。",
			"backToRules": "返回规则",
			"emailAddressOptionalInfo": "可填写用于接收审批结果通知的电子邮箱（选填），该邮箱不会公开。",
			"completeRegistration": "完成注册",
			"backToHome": "返回首页",
			"trySignupAgain": "重新注册",
			"noAccountYet": "还没有账号？",
			"copyInviteLink": "复制邀请链接",
			"passwordGuidance": "建议结合大小写字母、数字与符号，并使用更长的密码。",
			"showPassword": "显示密码",
			"hidePassword": "隐藏密码",
			"reasonTooLong": "请控制在 1000 字以内",
			"captchaLoadFailed": "验证码加载失败，请检查网络或广告拦截插件后重试。",
			"homeTimelineEmptyHint": "您还没有关注任何用户，或主页时间线暂无帖子。",
			"viewLocalTimeline": "查看本地时间线",
			"_missing": {
				"invitationCode": "请输入邀请码",
				"username": "请输入可用的用户名",
				"email": "请输入可用的电子邮箱",
				"password": "请输入密码",
				"passwordRetype": "两次输入的密码不一致",
				"reason": "请输入加入理由",
				"reasonTooLong": "加入理由需控制在 1000 字以内",
				"captcha": "请完成人机验证"
			},
			"_errors": {
				"captchaFailed": "人机验证未通过，请重试。",
				"invitationCodeInvalid": "邀请码无效。",
				"invitationCodeUsed": "该邀请码已被使用。",
				"invitationCodeExpired": "该邀请码已过期。",
				"invitationCodeLocked": "该邀请码正在被待确认的注册占用，请查收确认邮件或在 30 分钟后重试。",
				"usernameUnavailable": "该用户名不可用，请更换其他用户名。",
				"emailUnavailable": "该电子邮箱不可用。",
				"emailSendFailed": "确认邮件发送失败，请稍后重试。",
				"reasonTooLong": "加入理由需控制在 1000 字以内。",
				"linkExpired": "确认链接已过期（超过 30 分钟），请重新注册。",
				"linkInvalid": "确认链接无效或已使用。"
			}
		},
		"_permissions": {
			"write:admin:approve-user": "批准账户注册申请",
			"write:admin:decline-user": "拒绝账户注册申请"
		},
		"allowClickingNotifications": "允许点击弹出通知",
		"approvals": "审批",
		"registerApproveConfirm": "是否批准该注册申请？",
		"registerApproveConfirmDescription": "此操作无法撤销。批准后，将向该用户发送一封确认注册已获批准的电子邮件。",
		"approvalRequiredForSignup": "账户注册需要审批",
		"signupPendingApprovals": "账户注册审批",
		"pendingUserApprovals": "有用户正在等待审批。",
		"approveAccount": "批准",
		"denyAccount": "拒绝并删除账户",
		"approved": "已批准",
		"notApproved": "未批准",
		"approvalStatus": "审批状态",
		"approvalRequiredToRegister": "此服务器目前实行注册审批制。请输入加入理由，只有获批的申请者才能完成注册。",
		"registerReason": "注册理由",
		"registerHasNotBeenApprovedYet": "您的注册申请尚未获批，请稍后再试。如果您在注册时填写了电子邮件地址，申请获批后将通过电子邮件通知您。",
		"registerApprovalEmailRecommended": "强烈建议将电子邮件地址设为账户注册必填项，以便在注册申请获批后通知申请者。",
		"pariMisskeyAbout": "Pari Cafe 使用的是经过定制的 Misskey 版本。",
		"timeTravel": "时间旅行",
		"timeTravelDescription": "查看指定日期和时间之前发布的帖子。",
		"undoPostForm": "撤销",
		"clearPostForm": "清空",
		"pariPlusInfo": "使用 Pari Plus! 定制的 Misskey",
		"pariPlusSystemSettings": "Pari Plus! 系统设置",
		"pariPlusNoteSettings": "Pari Plus! 帖子设置",
		"pariPlusAppearanceSettings": "Pari Plus! 外观设置",
		"pariPlusFontPicker": "默认字体",
		"enableRenderingOptimization": "启用渲染优化",
		"enableTranslateButton": "在帖子上显示翻译按钮",
		"showDetailTimeWhenHover": "悬停在帖子时间戳上时显示具体时间",
		"noteClickToOpen": "点击帖子以打开详情",
		"enableFallbackReactButton": "显示备用回应按钮",
		"enableMFMCheatsheet": "在发帖表单中显示 MFM 速查表",
		"enableUndoClearPostForm": "在发帖表单中显示撤销和清空按钮",
		"collapseNotesRepliedTo": "折叠回复所引用的原帖预览",
		"alwaysCollapseRenotes": "始终折叠转帖",
		"collapseEverything": "折叠所有帖子",
		"collapseEverythingDescription": "启用后，所有帖子都会折叠，点击即可展开。",
		"disableReactionsViewer": "隐藏帖子上的表情回应",
		"collapsedUnexpectedLangs": "折叠使用非预期语言的帖子",
		"emojiAutoSpacing": "插入表情符号时自动添加空格",
		"renderEmojiInPostForm": "编辑框渲染表情",
		"renderEmojiInPostFormDescription": "在发帖编辑框中直接显示自定义表情图片，而非表情代码。",
		"clickToShowInstanceTickerWindow": "点击实例标识以显示实例信息",
		"autoSpacing": "自动间距",
		"autoSpacingDescription": "使用浏览器在中日韩文字与英文字母、数字之间添加视觉间距。",
		"defaultLike": "默认点赞表情",
		"_dataRequest": {
			"label": "数据导出",
			"title": "请求账户数据",
			"warn": "每 3 天只能请求导出一次数据。",
			"text": "数据准备好可供下载后，将通过此账户注册的电子邮件地址通知您。",
			"button": "请求导出"
		},
		"pakki": "Pakki",
		"_pakki": {
			"betaNotice": "Pakki UI 当前处于 Beta 阶段。",
			"commandPalettePlaceholder": "搜索页面或操作...",
			"openFullComposer": "在完整编辑器中打开",
			"quickJump": "快速跳转",
			"noResults": "没有匹配的项目",
			"toggleTheme": "切换配色",
			"wideView": "宽屏显示",
			"fullscreenEditor": "全屏编辑",
			"exitFullscreenEditor": "退出全屏",
			"openSandbox": "沙箱打开",
			"directOpen": "直接打开",
			"sandboxDetails": "禁用脚本，网站仍可看到你的 IP",
			"sandboxLabel": "在 {instance} 内隔离浏览",
			"sandboxUnavailable": "此网页无法在沙箱内显示",
			"copyLinkFailed": "复制失败，请手动复制链接",
			"preferenceSyncToggleFailed": "未能更改同步设置，请重试",
			"preferenceSyncSaveFailed": "已保存在本机，暂未同步到其他设备",
			"expandThread": "加载上文",
			"cancelThreadLoad": "加载中，点此取消",
			"retryThreadLoad": "重新加载上文",
			"collapseThread": "收起线程",
			"startConversation": "发起私信",
			"selectParticipantsHint": "搜索并选择 1 位或多位成员（支持跨站组合）",
			"groupNameOptional": "群聊名称（纯本站多人时生效）",
			"createGroupConfirmRemote": "远端用户无法加入纯本站聊天室，也无法查看此前的站内历史。是否改为用当前成员与对方新建跨站多人私信？",
			"groupMembers": "对话成员",
			"pendingInvitations": "待处理群聊邀请",
			"mentionListLabel": "提及用户",
			"hapticFeedback": "触感反馈",
			"hapticFeedbackHint": "在支持的设备上，切换底栏、长按、拖动换位、点赞或选择表情时会轻微震动。iPhone 上轻点底栏切换页面可获得反馈，长按帖文时不震动。",
			"pakkiFontSetting": "字体设置",
			"pakkiFontRcmd": "Pakki RCMD 组合",
			"pakkiFontReading": "正文",
			"pakkiFontInterface": "界面",
			"pakkiFontSystemStack": "系统西文字体 + 系统中文字体",
			"pakkiFontFallback": "设备缺少指定字体时，会自动使用替代字体。",
			"pakkiFontSample": "窗外下着小雨，唱片刚好转到 Blue in Green。",
			"pakkiFontSerif": "Pakki Serif 组合",
			"pakkiFontSans": "Pakki Sans 组合",
			"pakkiFontSystem": "跟随系统默认",
			"pakkiContrastSetting": "Pakki 对比度",
			"pakkiContrastHigh": "高",
			"pakkiContrastMedium": "中",
			"pakkiContrastLow": "低",
			"expandCollapsedNotes": "展开 {n} 条回复",
			"expandCollapsedNotesOne": "展开 1 条回复",
			"collapseCollapsedNotes": "收起 {n} 条回复",
			"collapseCollapsedNotesOne": "收起 1 条回复",
			"expandMoreBranches": "另有 {n} 个分支",
			"expandMoreBranchesOne": "另有 1 个分支",
			"collapseMoreBranches": "收起 {n} 个分支",
			"collapseMoreBranchesOne": "收起 1 个分支",
			"viewBranchReplies": "此分支的 {n} 条回复",
			"viewBranchRepliesOne": "此分支的 1 条回复",
			"mediaBuffered": "已缓冲 {percent}%",
			"mediaSeek": "定位进度",
			"mediaPlay": "播放",
			"mediaPause": "暂停",
			"mediaMute": "静音",
			"mediaUnmute": "取消静音",
			"previous": "上一项",
			"moveUp": "上移",
			"moveDown": "下移",
			"moveUpItem": "上移第 {n} 项",
			"moveDownItem": "下移第 {n} 项",
			"safeMode": "安全模式",
			"enableStackingRouterView": "启用堆叠路由视图",
			"enableFolderPageView": "启用文件夹分页视图",
			"enableWebTranslatorApi": "启用浏览器内置翻译 API",
			"axisPosition": "{axis} 位置",
			"importSource": "来源",
			"apiConsole": "API 控制台",
			"apiDoc": "API 文档",
			"testWebhookEvent": "测试 {event}",
			"botBadge": "机器人",
			"rawData": "原始数据",
			"userSuspended": "已冻结",
			"userSilenced": "已静默",
			"welcomeToMisskey": "欢迎来到 Misskey！",
			"testCaptchaAlt": "测试验证码",
			"testCaptchaPassed": "测试验证码已通过！",
			"testCaptchaPrompt": "请输入「ai-chan-kawaii」以通过验证码",
			"submit": "提交",
			"games": "游戏",
			"invalidUrl": "无效的 URL",
			"adsByHost": "由 {host} 提供的广告",
			"titleCopy": "{title}（副本）",
			"apiEndpoint": "接口端点",
			"apiParams": "参数（JSON 或 JSON5）",
			"apiWithCredential": "附带凭据",
			"apiResponse": "响应",
			"notAUser": "不是用户",
			"misskeyLogoAlt": "Misskey 徽标",
			"themeSwatchBackground": "背景色 {color}",
			"themeSwatchAccent": "强调色 {color}",
			"themeSwatchText": "文字色 {color}",
			"stateShown": "显示",
			"stateHidden": "隐藏",
			"playPresetOmikuji": "抽签",
			"playPresetQuiz": "问答",
			"playPresetTimelineViewer": "时间线查看器",
			"pleaseSaveFirst": "请先保存",
			"apRequestsInboxReceived": "AP 请求：已接收（inboxReceived）",
			"apRequestsDeliverSucceeded": "AP 请求：投递成功（deliverSucceeded）",
			"apRequestsDeliverFailed": "AP 请求：投递失败（deliverFailed）",
			"activeUsersHeatmap": "活跃用户热力图",
			"retentionRate": "留存率",
			"federationSub": "订阅",
			"federationPub": "发布",
			"statusWithValue": "状态：{status}",
			"treasure": "宝藏",
			"specialThanks": "特别鸣谢",
			"wellKnownResources": "Well-known 资源",
			"refreshRequested": "已请求刷新",
			"refreshMetadata": "刷新元数据",
			"reversiCell": "格子 ({x}, {y})",
			"reversiSquare": "棋格 {pos}",
			"clickCookie": "点击饼干",
			"cookieAlt": "饼干",
			"clicksCount": "点击次数：{count}",
			"bubbleGameNext": "下一个",
			"gameOver": "游戏结束",
			"bubbleModeNormal": "标准",
			"bubbleModeSquare": "方形",
			"bubbleModeYen": "日元",
			"bubbleModeSweets": "甜点",
			"devBuild": "开发构建",
			"adminLastPosted": "最后发帖",
			"adminOwner": "上传者",
			"adminUserId": "用户 ID",
			"adminMismatch": "输入不匹配",
			"adminIpFirstSeen": "日期为首次记录该 IP 地址的时间。",
			"adminCopyId": "复制 ID",
			"adminCopyJson": "复制 JSON",
			"adminAnnouncement": "新建公告",
			"adminEmoji": "添加表情符号",
			"adminDecoration": "添加头像装饰",
			"adminHeaders": "响应头",
			"adminSelectMode": "选择模式",
			"adminSelectAll": "全选",
			"adminSetCategory": "设置分类",
			"adminSetTag": "设置标签",
			"adminAddTag": "添加标签",
			"adminRemoveTag": "移除标签",
			"adminSetLicense": "设置许可证",
			"adminUpdatedFrom": "更新时间（起）",
			"adminUpdatedTo": "更新时间（止）",
			"adminFirstPage": "第一页",
			"adminPreviousPage": "上一页",
			"adminNextPage": "下一页",
			"adminLastPage": "最后一页",
			"adminHeatmap": "热力图",
			"adminHeatmapSource": "热力图数据源",
			"adminDeliver": "投递",
			"adminInbox": "收件",
			"adminDeliverQueue": "投递队列",
			"adminInboxQueue": "收件队列",
			"adminErrored": "出错的实例",
			"adminProcess": "处理",
			"adminWaiting": "等待中",
			"adminFailed": "失败",
			"adminLatest": "最新",
			"adminData": "数据",
			"adminResult": "结果",
			"adminAttempts": "尝试次数",
			"adminAttempt": "尝试",
			"adminProgress": "进度",
			"adminSpent": "耗时",
			"adminProcessedAt": "处理时间",
			"adminFinishedAt": "完成时间",
			"adminFailedReason": "失败原因",
			"adminCreated": "已创建",
			"adminProcessed": "已处理",
			"adminRead": "读取",
			"adminWrite": "写入",
			"adminUptime": "运行时间",
			"adminClientsBlocked": "阻塞的客户端",
			"adminClientsConnected": "已连接的客户端",
			"adminMemoryPeak": "内存使用峰值",
			"adminMemoryTotal": "内存总量",
			"adminMemoryUsed": "已用内存",
			"adminInbound": "接收",
			"adminOutFail": "发送失败",
			"adminOutSuccess": "发送成功",
			"adminApRequests": "AP 请求",
			"adminEmailValidation": "验证邮箱有效性",
			"adminUseVerify": "使用 Verifymail.io API",
			"adminUseTrueMail": "使用 TrueMail API",
			"adminBannedDomains": "禁用的邮箱域名",
			"adminBannedList": "禁用邮箱域名列表",
			"adminLogIp": "记录 IP 地址",
			"adminRemoteCleaning": "清理远程帖文（实验性）",
			"adminMeasurement": "衡量 ID",
			"adminAuthKey": "认证密钥",
			"adminProAccount": "专业版账户",
			"adminTrueMailInstance": "TrueMail API 实例",
			"adminSetup": "服务器设置向导",
			"adminOpenSetup": "打开设置向导",
			"adminPublicKey": "公钥",
			"adminPrivateKey": "私钥",
			"adminAccessKey": "访问密钥",
			"adminSecretKey": "秘密密钥",
			"adminForm": "表单",
			"adminSize": "大小",
			"adminCloudflareDocs": "Cloudflare 文档",
			"adminRole": "新角色",
			"adminSystemWebhook": "系统 Webhook",
			"adminDeepL": "DeepL 翻译",
			"adminTestEmail": "测试邮件",
			"adminTestBody": "这是一封测试邮件。",
			"adminJobs": "任务",
			"adminMime": "MIME 类型",
			"adminPublicUrl": "公开链接",
			"adminOriginalUrl": "原始链接",
			"adminTestCaptcha": "测试验证码",
			"adminPathStyle": "强制使用路径式 URL",
			"adminClientDistribution": "客户端与 UI 分布",
			"adminUiEdition": "Web / PWA 界面版本",
			"adminAccessPlatform": "访问载体（Web / PWA / App）",
			"adminClassicVue": "原版 Vue",
			"adminPlatformWeb": "Web",
			"adminPlatformPwa": "PWA",
			"adminPlatformApp": "App",
			"adminWindow10m": "10m",
			"adminWindow24h": "24h",
			"adminWindow7d": "7d",
			"adminDualUiUsers": "双端",
			"adminPakkiInPwa": "PWA 中 Pakki",
			"adminClientStatsFootnote": "排除 Bot 账号 · App 含 Misskey 与 Mastodon 客户端 · 按登录本地用户去重"
		},
		"_eventTab": {
			"sectionTitle": "时间线活动标签页",
			"sectionDescription": "在时间线最左侧固定一个节日活动或年终总结特设图标标签页。",
			"enabled": "启用活动标签页",
			"eventId": "活动标识（ID）",
			"eventIcon": "标签图标",
			"defaultTabLabel": "活动",
			"eventTitle": "标题（悬停提示 / 无障碍读屏）",
			"localOnly": "仅对本地登录用户显示",
			"iconSparkle": "四芒星 (✦)",
			"iconCake": "蛋糕",
			"iconGift": "礼物",
			"iconConfetti": "礼花",
			"presetRecap2026": "Pari Cafe 2026 年度特调（recap-2026）"
		},
		"_recap": {
			"tabTitle": "Pari Cafe {year} 年度特调",
			"coverLead": "已与 Pari Cafe 相伴 {days} 天，开启你的 {year} 年度记忆。",
			"enterButton": "开启我的 {year}",
			"loading": "正在为你调制 {year} 年度回顾…",
			"loadFailed": "暂时无法加载年度回顾",
			"retry": "重试",
			"exit": "退出",
			"shareButton": "一键发帖分享",
			"downloadPng": "下载高清 PNG"
		},
		"editHistory": "编辑历史",
		"narrowVisibilityConfirmWarn": "可见范围收窄后无法恢复为更公开的状态，且此前已分发至部分远端服务器的副本可能不会自动收窄（如需从远端撤回请直接删除帖子）。是否继续？",
		"editPollResetVotesConfirmWarn": "修改投票选项或多选模式将清空当前所有投票（修改前的票数将保留在编辑历史中）。是否继续？",
		"_emojiPalette": {
			"showRandomEmojis": "显示随机表情"
		}
	},
	"zh-TW": {
		"cancelFollowRequestConfirm": "要取消向 {name} 送出的追隨申請嗎？",
		"rejectFollowRequestConfirm": "要拒絕來自 {name} 的追隨申請嗎？",
		"selectClip": "選擇摘錄",
		"preprocessing": "準備中",
		"uploadNFiles": "上傳了 {n} 個檔案",
		"readAllChatMessages": "將所有訊息標記為已讀",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "「{x}」已開啟。要關閉同步並手動切換模式嗎？\n",
		"unselectFolder": "取消選擇資料夾",
		"dropHereToUpload": "將檔案拖放至此處即可上傳",
		"uploadFolderDeletionConfirm": "此資料夾已被設定為預設上傳位置。刪除後，預設上傳設定將會取消，檔案將會上傳至根目錄。",
		"showMediaListByGridInWideArea": "當畫面寬度較寬時，將媒體清單以橫向排列顯示",
		"newNote": "新的貼文",
		"notificationSoundSettings": "設定通知音效",
		"removeFromAntenna": "從這個天線刪除",
		"removeNoteFromAntennaConfirm": "要從「{name}」刪除這則貼文嗎？",
		"disableShowingAnimatedImages_caption": "無論這個設定如何，如果動畫圖片無法播放，可能是因為瀏覽器或作業系統的無障礙設定、省電設定等產生了干擾。",
		"needToRestartServerToApply": "必須重新啟動伺服器才會使變更生效。",
		"cannotUploadBecauseUnallowedFileType": "由於檔案類型不被允許，無法上傳。\n",
		"cannotUploadBecauseNoSuchFolder": "找不到上傳位置的資料夾。請確認預設上傳位置的設定。",
		"pleaseAllowPushNotification": "請允許瀏覽器的通知設定",
		"browserPushNotificationDisabled": "取得通知發送權限失敗",
		"browserPushNotificationDisabledDescription": "您沒有權限從 {serverName} 發送通知。請在瀏覽器設定中允許通知，然後再試一次。",
		"cannotPreview": "無法預覽",
		"custom": "自訂",
		"usersSearchNotAvailable": "無法使用使用者搜尋功能。",
		"showRoleBadgesOfRemoteUsers": "顯示授予遠端使用者的角色徽章",
		"notifyUsers": "設定了貼文通知的使用者",
		"emailVerificationFailedError": "驗證您的電子郵件地址時出現問題。連結可能已過期。",
		"cannotSelectSensitiveMedia": "無法選擇敏感媒體內容",
		"cannotSelectSensitiveMediaDescription": "如果你自己冇設定過敏感內容，但都出現呢個錯誤，咁可能係系統自動判斷呢個媒體係敏感內容。\n如果根據伺服器嘅規則，其實唔需要標記為敏感內容，請解除呢個檔案嘅敏感設定，然後再試多次。",
		"draft": "草稿\n",
		"draftsAndScheduledNotes": "草稿與排定發布",
		"preferenceSyncConflictChoiceMerge": "合併至",
		"advice": "建議",
		"realtimeMode": "即時模式",
		"turnItOn": "開啟",
		"turnItOff": "關閉",
		"emojiMute": "表情符號靜音",
		"emojiUnmute": "表情符號解除靜音",
		"muteX": "將 {x} 靜音",
		"unmuteX": "將 {x} 解除靜音",
		"abort": "取消",
		"tip": "提示與技巧",
		"redisplayAllTips": "重新顯示所有「提示與技巧」",
		"hideAllTips": "隱藏所有「提示與技巧」",
		"defaultImageCompressionLevel": "預設的影像壓縮程度",
		"defaultImageCompressionLevel_description": "低的話可以保留畫質，但是會增加檔案的大小。<br>高的話可以減少檔案大小，但是會降低畫質。",
		"defaultCompressionLevel": "預設的壓縮程度",
		"defaultCompressionLevel_description": "低的話可以保留品質，但是會增加檔案的大小。<br>高的話可以減少檔案大小，但是會降低品質。",
		"inMinutes": "分鐘",
		"inDays": "日",
		"safeModeEnabled": "啟用安全模式",
		"pluginsAreDisabledBecauseSafeMode": "由於啟用安全模式，所有的外掛都被停用。",
		"customCssIsDisabledBecauseSafeMode": "由於啟用安全模式，所有的客製 CSS 都被停用。",
		"themeIsDefaultBecauseSafeMode": "在安全模式啟用期間將使用預設主題。關閉安全模式後會恢復原本的設定。",
		"thankYouForTestingBeta": "感謝您協助驗證 beta 版！",
		"createUserSpecifiedNote": "建立指定使用者的貼文",
		"schedulePost": "排定發布",
		"scheduleToPostOnX": "排定在 {x} 發布",
		"scheduledToPostOnX": "已排定在 {x} 發布貼文",
		"schedule": "排定",
		"scheduled": "排定",
		"widgets": "小工具",
		"deviceInfo": "硬體資訊",
		"deviceInfoDescription": "在提出技術性諮詢時，若能同時提供以下資訊，將有助於解決問題。",
		"youAreAdmin": "您是管理員",
		"frame": "邊框",
		"presets": "預設值",
		"zeroPadding": "補零",
		"nothingToConfigure": "無可設定的項目",
		"viewRenotedChannel": "顯示轉發貼文者的頻道",
		"previewingTheme": "正在預覽主題",
		"previewingThemeRestore": "復原",
		"accessToken": "存取權杖",
		"chooseEmojiPalette": "選擇表情符號調色盤",
		"addToEmojiPalette": "增加表情符號調色盤",
		"emojiPaletteAlreadyAddedConfirm": "此表情符號在這個表情符號調色盤裡已經有了。確定要增加嗎？",
		"append": "加在最後",
		"prepend": "加在前面",
		"urlPreviewSensitiveList": "限制縮圖顯示的 URL",
		"urlPreviewSensitiveListDescription": "以空格指定為 AND，以換行指定為 OR。若以斜線（/）包圍則視為正規表達式。符合條件時，將不再顯示縮圖。",
		"pixelatedZoom": "像素藝術縮放模式",
		"_imageEditing": {
			"_vars": {
				"caption": "檔案標題",
				"filename": "檔案名稱",
				"filename_without_ext": "無副檔名的檔案名稱",
				"year": "拍攝年份",
				"month": "拍攝月份",
				"day": "拍攝日期",
				"hour": "拍攝時間（小時）",
				"minute": "拍攝時間（分鐘）",
				"second": "拍攝時間（秒）",
				"camera_model": "相機名稱",
				"camera_lens_model": "鏡頭型號",
				"camera_mm": "焦距",
				"camera_mm_35": "焦距（換算為 35mm 底片等效焦距）",
				"camera_f": "光圈",
				"camera_s": "快門速度",
				"camera_iso": "ISO 感光度",
				"gps_lat": "緯度",
				"gps_long": "經度"
			}
		},
		"_imageFrameEditor": {
			"title": "編輯邊框",
			"tip": "可以在圖片上添加包含邊框或 EXIF 的標籤來裝飾圖片。",
			"header": "標題",
			"footer": "頁尾",
			"borderThickness": "邊框寬度",
			"labelThickness": "標籤寬度",
			"labelScale": "標籤縮放比例",
			"centered": "置中對齊",
			"captionMain": "標題文字（大）",
			"captionSub": "標題文字（小）",
			"availableVariables": "可使用的變數",
			"withQrCode": "二維條碼",
			"backgroundColor": "背景顏色",
			"textColor": "文字顏色",
			"font": "字型",
			"fontSerif": "襯線體",
			"fontSansSerif": "無襯線體",
			"quitWithoutSaveConfirm": "不儲存就退出嗎？",
			"failedToLoadImage": "圖片載入失敗"
		},
		"_compression": {
			"_quality": {
				"high": "高品質",
				"medium": "中品質",
				"low": "低品質"
			},
			"_size": {
				"large": "大",
				"medium": "中",
				"small": "小"
			}
		},
		"_order": {
			"newest": "最新的在前",
			"oldest": "最舊的在前"
		},
		"_chat": {
			"youAreNotAMemberOfThisRoomButInvited": "您不是此聊天室的參與者，但已收到邀請。若要加入，請先接受邀請。\n",
			"doYouAcceptInvitation": "您要接受這個邀請嗎？\n"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "顯示高品質的圖片預覽圖",
			"uiAnimations": "使用者介面的動畫效果\n",
			"realtimeMode_description": "已與伺服器建立連線，將即時更新內容。這可能會增加資料傳輸量與電池消耗。\n",
			"contentsUpdateFrequency": "內容取得頻率",
			"contentsUpdateFrequency_description": "頻率越高，內容更新越即時，但可能會降低效能，並增加資料傳輸量與電池消耗。\n",
			"contentsUpdateFrequency_description2": "當即時模式開啟時，不論此設定為何，內容都會即時更新。",
			"showUrlPreview": "顯示網址預覽",
			"showAvailableReactionsFirstInNote": "將可用的反應顯示在頂部",
			"showPageTabBarBottom": "在底部顯示頁面的標籤列",
			"emojiPaletteBanner": "可以將固定顯示在表情符號選擇器的預設項目註冊為調色盤，或者自訂選擇器的顯示方式。",
			"enableAnimatedImages": "啟用動畫圖片",
			"settingsPersistence_title": "設定的持久化",
			"settingsPersistence_description1": "啟用「設定的持久化」後，可以防止設定資訊遺失。",
			"settingsPersistence_description2": "依環境不同，可能無法啟用。",
			"autoplayEmbededPlayerOfUrlPreview": "自動播放 URL 預覽的嵌入式播放器",
			"expandUrlPreviewAutomatically": "自動展開 URL 預覽"
		},
		"_preferencesProfile": {
			"manageProfiles": "管理個人檔案",
			"shareSameProfileBetweenDevicesIsNotRecommended": "不建議在多個裝置上共用同一個設定檔。",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "如果您希望在多個裝置之間同步某些設定項目，請分別啟用「跨裝置同步」選項。"
		},
		"_preferencesBackup": {
			"forceBackup": "強制備份設定"
		},
		"_followApproval": {
			"groupTitle": "核准追隨請求",
			"inactiveDescription": "由於所有追隨都將變更為審核制，時效性設定將不適用。若取消追隨審核制，以下設定將會重新生效。",
			"title": "將來自新帳號的追隨設為審核制",
			"autoAcceptDescription": "即使您開啟了追隨審核制，或是將新帳號的追隨設為保留，您正在追隨的對象也會自動通過審核。",
			"description": "對於尚未超過指定期間的對象，將以追隨請求的形式予以保留。這不會影響現有的追隨者。若您已開啟追隨對象的自動核准，該對象將會被自動核准。",
			"local": "來自本地使用者的追隨",
			"localDescription": "將根據在此伺服器建立帳號後的期間來進行判斷。",
			"remote": "來自遠端使用者的追隨",
			"remoteDescription": "並非根據對方的伺服器建立時間，而是根據此伺服器首次辨識該帳號後的期間來進行判斷。",
			"useDefault": "使用預設值（目前無效）",
			"custom": "指定期間",
			"period": "需要審核的期間",
			"unit": "單位",
			"invalidPeriod": "期間錯誤。請在可設定的範圍內輸入 1 秒以上的期間。"
		},
		"_announcement": {
			"autoArchiveAt": "自動封存時間",
			"autoArchiveAtDescription": "超過指定的時間後，此通知將自動封存。若為空白則不會自動封存。",
			"autoArchiveAtMustBeInFuture": "請指定比目前時間更晚的自動封存時間。"
		},
		"_serverSettings": {
			"remoteNotesCleaning": "自動清除遠端發佈內容",
			"remoteNotesCleaning_description": "啟用後，系統會定期清理未被參照的舊遠端貼文，以抑制資料庫的膨脹。",
			"remoteNotesCleaningMaxProcessingDuration": "清理作業的最長持續時間",
			"remoteNotesCleaningExpiryDaysForEachNotes": "貼文最短保留天數",
			"singleUserMode": "單人模式",
			"singleUserMode_description": "如果只有自己使用此伺服器的話，啟用此模式將使效能最佳化。",
			"signToActivityPubGet": "簽署 GET 請求",
			"signToActivityPubGet_description": "通常應該啟用此功能。停用可能會改善聯邦通訊的問題，但反過來也可能會使某些伺服器無法通訊。",
			"proxyRemoteFiles": "代理提供遠端檔案",
			"proxyRemoteFiles_description": "啟用時，它會代理並提供遠端檔案。 這有助於產生影像縮圖和保護使用者隱私。",
			"allowExternalApRedirect": "允許透過 ActivityPub 查詢時進行重新導向",
			"allowExternalApRedirect_description": "啟用後，其他伺服器可以透過此伺服器查詢第三方的內容，但也可能導致內容遭到冒充的風險。",
			"userGeneratedContentsVisibilityForVisitor": "使用者建立的內容對訪客的公開範圍",
			"userGeneratedContentsVisibilityForVisitor_description": "這有助於防止一些問題的發生，例如未經適當審核的不適當遠端內容無意中透過您自己的伺服器發佈到網際網路上。",
			"userGeneratedContentsVisibilityForVisitor_description2": "包括伺服器接收到的遠端內容在內，無條件地將伺服器內所有內容公開到網際網路上是具有風險的。特別是對於不了解分散式架構特性的瀏覽者來說，他們可能會誤以為這些遠端內容是由該伺服器所創建的，因此需要特別留意。",
			"restartServerSetupWizardConfirm_title": "要重新執行伺服器的初始設定精靈嗎？",
			"restartServerSetupWizardConfirm_text": "當前的部分設定將會被重設。",
			"entrancePageStyle": "入口頁面的樣式",
			"showTimelineForVisitor": "顯示時間軸",
			"showActivitiesForVisitor": "顯示活動",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "全部公開\n",
				"localOnly": "僅公開本地內容，遠端內容則不公開\n",
				"none": "全部不公開"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize_caption": "前端可能還有其他設定值，例如反向代理或 CDN。",
				"maxFileSize_caption2": "伺服器整體的最大檔案大小設定為 {max}。若要允許上傳更大的檔案，請在 Misskey 設定檔中放寬此設定。",
				"canSearchUsers": "可使用使用者搜尋功能",
				"canCreateChannel": "建立頻道",
				"uploadableFileTypes": "可上傳的檔案類型",
				"uploadableFileTypes_caption": "請指定 MIME 類型。可以用換行區隔多個類型，也可以使用星號（*）作為萬用字元進行指定。（例如：image/*）\n",
				"uploadableFileTypes_caption2": "有些檔案可能無法判斷其類型。若要允許這類檔案，請在指定中加入 {x}。",
				"noteDraftLimit": "伺服器端可建立的貼文草稿數量上限\n",
				"scheduledNoteLimit": "同時建立的排定發布數量",
				"watermarkAvailable": "浮水印功能是否可用",
				"canEditNote": "編輯貼文",
				"canImportNotes": "允許匯入貼文"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "敏感媒體的判定已分離至外部服務（sensitive-detector）。若要使用此功能，必須另外設定 Sidecar 服務，並設定下方的連接資訊。若未設定連接資訊，則不會執行判定（視為非敏感內容）。",
			"apiUrl": "判定服務的連接資訊 URL",
			"apiUrlDescription": "sensitive-detector 服務的基礎網址（例如：http://localhost:3009）。若要連接位於私有網路上的服務，請在設定檔的 allowedPrivateNetworks 中允許對應的連接網路。若使用代理伺服器（Proxy），也請一併設定 proxyBypassHosts。若留白，則不會執行敏感內容判定。",
			"apiKey": "API 金鑰",
			"apiKeyDescription": "若判定服務端已設定認證（Bearer Token），請輸入此資訊。若未設定，請保持空白。",
			"timeout": "連線逾時（微秒）",
			"timeoutDescription": "單次判定請求的逾時時間。",
			"maxImagesPerRequest": "每筆請求的最大圖片數量",
			"maxImagesPerRequestDescription": "當判定包含多個影格的內容（如影片等）時，為每筆請求所允許的單次最大圖片數量。超過此數量的部分將會分割並依序發送。請確保此數值不超過 sensitive-detector 端的 maxParts 設定（預設值：10）。若超過該數值，該區塊（Chunk）的所有項目將被視為非敏感內容。"
		},
		"_theme": {
			"copyThemeCode": "複製主題代碼"
		},
		"_time": {
			"month": "個月"
		},
		"_auth": {
			"alreadyAuthorized": "此應用程式已被授予存取權限。"
		},
		"_widgetOptions": {
			"showHeader": "檢視標頭 ",
			"transparent": "使背景透明",
			"height": "高度",
			"_button": {
				"colored": "彩色"
			},
			"_clock": {
				"size": "尺寸",
				"thickness": "指針粗細",
				"thicknessThin": "細",
				"thicknessMedium": "普通",
				"thicknessThick": "粗",
				"graduations": "刻度盤",
				"graduationDots": "圓點",
				"graduationArabic": "阿拉伯數字",
				"fadeGraduations": "刻度淡出",
				"sAnimation": "秒針的動畫效果",
				"sAnimationElastic": "真實的",
				"sAnimationEaseOut": "滑順",
				"twentyFour": "24 小時制",
				"labelTime": "時間",
				"labelTz": "時區",
				"labelTimeAndTz": "時間與時區",
				"timezone": "時區",
				"showMs": "顯示毫秒",
				"showLabel": "顯示標記"
			},
			"_jobQueue": {
				"sound": "播放音效"
			},
			"_rss": {
				"url": "RSS 訂閱網址",
				"refreshIntervalSec": "更新間隔（秒）",
				"maxEntries": "最大顯示數量"
			},
			"_rssTicker": {
				"shuffle": "顯示順序隨機排列",
				"duration": "RSS 跑馬燈的捲動速度（秒）",
				"reverse": "反方向滾動"
			},
			"_birthdayFollowings": {
				"period": "時長"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "尚有未上傳的檔案，確定要放棄並關閉表單嗎？",
			"uploaderTip": "檔案尚未上傳。您可以從檔案選單中設定重新命名、裁切圖片、加上浮水印、是否壓縮等選項。檔案會在發布貼文時自動上傳。\n",
			"showHowToUse": "顯示表單說明",
			"_howToUse": {
				"content_title": "內文",
				"content_description": "請輸入要發布的內容。",
				"toolbar_title": "工具列",
				"toolbar_description": "可以附加檔案或票選活動、設定註解與標籤、插入表情符號或提及等。",
				"account_title": "帳號選單",
				"account_description": "可以切換要發布的帳號，並查看該帳號所儲存的草稿與預約發布列表。",
				"visibility_title": "可見性",
				"visibility_description": "可以設定貼文的公開範圍。",
				"menu_title": "選單",
				"menu_description": "可以進行其他操作，例如儲存為草稿、預約發佈貼文、或設定反應等。\n",
				"submit_title": "貼文按鈕",
				"submit_description": "發布貼文。也可以使用 Ctrl + Enter 或 Cmd + Enter 來發布。"
			}
		},
		"_notification": {
			"scheduledNotePosted": "已排定發布貼文",
			"scheduledNotePostFailed": "排定發布貼文失敗了",
			"_types": {
				"scheduledNotePosted": "預約發佈成功",
				"scheduledNotePostFailed": "預約發佈失敗"
			}
		},
		"_deck": {
			"showHowToUse": "檢視使用者介面說明",
			"_howToUse": {
				"addColumn_title": "新增欄位",
				"addColumn_description": "您可以選擇要新增的欄位類型。",
				"settings_title": "使用者介面設定",
				"settings_description": "您可以對多欄模式使用者介面做詳細設定。",
				"switchProfile_title": "切換設定檔",
				"switchProfile_description": "將使用者介面佈局儲存為設定檔，就可以隨時切換使用。"
			},
			"_columns": {
				"clip": "摘錄"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "清除佇列",
			"promoteQueue": "重新嘗試排程中的工作",
			"approve": "已批准",
			"decline": "已拒絕註冊"
		},
		"_fileViewer": {
			"usage": "使用情況"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "不顯示網址預覽縮圖",
				"description": "將不再自動載入網址預覽縮圖。"
			},
			"_disableUrlPreview": {
				"title": "停用網址預覽",
				"description": "停用網址預覽功能。與單獨使用縮圖不同，這樣可以減少載入連結資訊本身。"
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "允許預覽目標的重新導向",
			"allowRedirectDescription": "設定當輸入的 URL 發生重新導向時，是否追蹤該重新導向並顯示預覽。若停用此功能，雖可節省伺服器資源，但將無法顯示重新導向後的內容。\n"
		},
		"_bootErrors": {
			"otherOption4": "以安全模式啟動 Misskey"
		},
		"_search": {
			"postFrom": "發布時間 from",
			"postTo": "發布時間 to"
		},
		"_serverSetupWizard": {
			"installCompleted": "Misskey 的安裝已經完成了！",
			"firstCreateAccount": "首先，請建立管理者帳戶。",
			"accountCreated": "已建立管理者帳戶！",
			"serverSetting": "伺服器設定",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "利用這個精靈，可以簡單地最佳化伺服器的設定。",
			"settingsYouMakeHereCanBeChangedLater": "這裡的設定之後也可以進行更改。\n",
			"howWillYouUseMisskey": "您打算如何使用 Misskey？\n",
			"_use": {
				"single": "單人伺服器",
				"single_description": "作為自己專用的伺服器，單獨使用。\n",
				"single_youCanCreateMultipleAccounts": "即使作為單人伺服器運行，根據需要也可以創建多個帳戶。\n",
				"group": "群組伺服器\n",
				"group_description": "邀請可信賴的其他使用者，共同使用伺服器。\n",
				"open": "開放式伺服器",
				"open_description": "運營時接納不特定多數的使用者。"
			},
			"openServerAdvice": "接納不特定多數使用者會帶來風險。為了能夠有效處理問題，建議建立完善的審查機制來進行運營。\n",
			"openServerAntiSpamAdvice": "為了防止自家伺服器成為垃圾郵件的跳板，必須啟用如 reCAPTCHA 等反機器人功能，並對安全性保持高度警覺。\n",
			"howManyUsersDoYouExpect": "您預計有多少人使用呢？\n",
			"_scale": {
				"small": "100人以下（小規模）\n",
				"medium": "100人以上1000人以下（中規模）\n",
				"large": "1000人以上（大規模）\n"
			},
			"largeScaleServerAdvice": "在大規模伺服器中，可能需要具備高階基礎設施知識，如負載平衡和資料庫複寫等。\n",
			"doYouConnectToFediverse": "您要連接到聯邦宇宙（Fediverse）嗎？\n",
			"doYouConnectToFediverse_description1": "連接到由分散型伺服器構成的網絡（聯邦宇宙）後，您可以與其他伺服器進行內容的互相交流。\n",
			"doYouConnectToFediverse_description2": "連接到聯邦宇宙被稱為「聯邦」。\n",
			"youCanConfigureMoreFederationSettingsLater": "您可以在稍後進行更高級的設定，例如指定可以聯繫的伺服器等。\n",
			"remoteContentsCleaning": "自動清理接收的內容",
			"remoteContentsCleaning_description": "進行聯邦後，會持續接收大量內容。啟用自動清理功能後，系統會自動從伺服器中刪除未被參照的過時內容，以節省儲存空間。",
			"adminInfo": "管理員資訊",
			"adminInfo_description": "設定用於接收查詢的管理者資訊。\n",
			"adminInfo_mustBeFilled": "當設置為開放伺服器或啟用聯邦時，必須填寫此資訊。\n",
			"followingSettingsAreRecommended": "建議使用下列設定",
			"applyTheseSettings": "套用此設定",
			"skipSettings": "跳過設定",
			"settingsCompleted": "設定完成！",
			"settingsCompleted_description": "辛苦了！準備已經完成，您可以立即開始使用伺服器了。\n",
			"settingsCompleted_description2": "詳細的伺服器設定可透過「控制臺」進行。",
			"donationRequest": "請求捐款",
			"_donationRequest": {
				"text1": "Misskey 是由志願者開發的免費軟體。",
				"text2": "為了能夠繼續開發，若您願意的話，請考慮進行捐款。\n",
				"text3": "也有提供支援者專屬的特典！\n"
			}
		},
		"_uploader": {
			"editImage": "編輯圖片",
			"compressedToX": "壓縮為 {x}",
			"savedXPercent": "節省了 {x}%",
			"abortConfirm": "有些檔案尚未上傳，您要中止嗎？",
			"doneConfirm": "有些檔案尚未上傳，是否要完成上傳？",
			"maxFileSizeIsX": "可上傳的最大檔案大小為 {x}。",
			"allowedTypes": "可上傳的檔案類型。",
			"tip": "檔案尚未上傳。您可以在此對話框中進行上傳前的確認、重新命名、壓縮、裁切等操作。準備完成後，請點選「上傳」按鈕開始上傳。\n"
		},
		"_clientPerformanceIssueTip": {
			"title": "如果覺得電池消耗過快的話",
			"makeSureDisabledAdBlocker": "請將廣告阻擋器停用",
			"makeSureDisabledAdBlocker_description": "廣告阻擋器可能會影響效能。請確認作業系統功能、瀏覽器設定或擴充功能中是否啟用了廣告阻擋器。\n",
			"makeSureDisabledCustomCss": "請停用自訂 CSS",
			"makeSureDisabledCustomCss_description": "覆蓋樣式可能會影響效能。請確認是否啟用了自訂 CSS 或其他會覆蓋樣式的擴充功能。\n",
			"makeSureDisabledAddons": "請停用擴充功能",
			"makeSureDisabledAddons_description": "部分擴充功能可能會干擾用戶端的運作並影響效能。請嘗試停用瀏覽器的擴充功能，以確認是否能改善情況"
		},
		"_clip": {
			"tip": "摘錄是一項可以用來整理貼文的功能。"
		},
		"_userLists": {
			"tip": "您可以建立包含任意使用者的清單。建立後的清單可以作為時間軸顯示。\n"
		},
		"watermark": "浮水印",
		"defaultPreset": "預設值",
		"_watermarkEditor": {
			"tip": "可以在圖片中以浮水印加上出處等資訊。",
			"quitWithoutSaveConfirm": "不儲存就退出嗎？",
			"driveFileTypeWarn": "不支援此檔案",
			"driveFileTypeWarnDescription": "請選擇圖片檔案",
			"title": "編輯浮水印",
			"cover": "覆蓋整體",
			"repeat": "佈局",
			"preserveBoundingRect": "調整使其在旋轉時不會突出",
			"opacity": "透明度",
			"scale": "大小",
			"text": "文字",
			"qr": "二維條碼",
			"position": "位置",
			"margin": "邊界",
			"type": "類型",
			"image": "圖片",
			"advanced": "進階",
			"angle": "角度",
			"stripe": "條紋",
			"stripeWidth": "線條寬度",
			"stripeFrequency": "線條數量",
			"polkadot": "波卡圓點",
			"checker": "棋盤格",
			"polkadotMainDotOpacity": "主圓點的不透明度",
			"polkadotMainDotRadius": "主圓點的尺寸",
			"polkadotSubDotOpacity": "子圓點的不透明度",
			"polkadotSubDotRadius": "子圓點的尺寸",
			"polkadotSubDotDivisions": "子圓點的數量",
			"leaveBlankToAccountUrl": "若留空則使用帳戶的 URL",
			"failedToLoadImage": "圖片載入失敗"
		},
		"_imageEffector": {
			"title": "特效",
			"addEffect": "新增特效",
			"discardChangesConfirm": "捨棄更改並退出嗎？",
			"failedToLoadImage": "圖片載入失敗",
			"_fxs": {
				"chromaticAberration": "色差",
				"glitch": "異常雜訊效果",
				"mirror": "鏡像",
				"invert": "反轉色彩",
				"grayscale": "黑白",
				"blur": "模糊",
				"pixelate": "馬賽克",
				"vignette": "暈映",
				"bloom": "泛光",
				"colorAdjust": "色彩校正",
				"colorClamp": "壓縮色彩",
				"colorClampAdvanced": "壓縮色彩（進階）",
				"distort": "變形",
				"threshold": "閾值",
				"zoomLines": "速度線",
				"stripe": "條紋",
				"polkadot": "波卡圓點",
				"checker": "棋盤格",
				"blockNoise": "阻擋雜訊",
				"tearing": "撕裂",
				"fill": "填充"
			},
			"_fxProps": {
				"angle": "角度",
				"scale": "大小",
				"size": "大小",
				"radius": "半徑",
				"samples": "取樣數",
				"offset": "位置",
				"color": "顏色",
				"opacity": "透明度",
				"additiveBlend": "相加混合",
				"normalize": "正規化",
				"amount": "數量",
				"lightness": "亮度",
				"contrast": "對比度",
				"hue": "色相",
				"brightness": "亮度",
				"saturation": "彩度",
				"max": "最大值",
				"min": "最小值",
				"direction": "方向",
				"phase": "相位",
				"frequency": "頻率",
				"strength": "強度",
				"glitchChannelShift": "偏移",
				"seed": "種子值",
				"redComponent": "紅色成分",
				"greenComponent": "綠色成分",
				"blueComponent": "青色成分",
				"threshold": "閾值",
				"centerX": "X中心座標",
				"centerY": "Y中心座標",
				"density": "密度",
				"zoomLinesOutlineThickness": "線條陰影的粗細",
				"zoomLinesMaskSize": "中心直徑",
				"circle": "圓形"
			}
		},
		"drafts": "草稿\n",
		"_drafts": {
			"select": "選擇草槁",
			"cannotCreateDraftAnymore": "已超出可建立的草稿數量上限。\n",
			"cannotCreateDraft": "無法以此內容建立草稿。\n",
			"delete": "刪除草稿",
			"deleteAreYouSure": "確定要刪除草稿嗎？\n",
			"noDrafts": "沒有草稿。\n",
			"replyTo": "回覆給 {user}\n",
			"quoteOf": "引用自 {user} 的貼文\n",
			"postTo": "發佈到 {channel}\n",
			"saveToDraft": "儲存為草稿",
			"restoreFromDraft": "從草稿復原\n",
			"restore": "還原",
			"listDrafts": "草稿清單",
			"schedule": "排定發布",
			"listScheduledNotes": "排定發布列表",
			"cancelSchedule": "解除排定"
		},
		"qr": "二維條碼",
		"_qr": {
			"showTabTitle": "檢視",
			"readTabTitle": "讀取",
			"shareTitle": "{name} {acct}",
			"shareText": "請在聯邦宇宙追隨我吧！",
			"chooseCamera": "選擇相機",
			"cannotToggleFlash": "無法切換閃光燈",
			"turnOnFlash": "開啟閃光燈",
			"turnOffFlash": "關閉閃光燈",
			"startQr": "啟動條碼掃描器",
			"stopQr": "停止條碼掃描器",
			"noQrCodeFound": "找不到 QR code",
			"scanFile": "掃描在裝置上的影像",
			"raw": "文字",
			"mfm": "MFM"
		},
		"_pwaInstall": {
			"installToHomeScreen": "安裝 Web App",
			"installGuideTitle": "如何安裝 Web App",
			"iosSafariGuide": "點擊螢幕底部（iPad 在頂部網址列）的「分享」按鈕，然後選擇「加入主畫面」並點擊「加入」。",
			"iosOtherGuide": "請在瀏覽器分享/選單中選擇「加入主畫面」，或複製連結後在 Safari 中開啟安裝。",
			"androidManualGuide": "請點擊瀏覽器右上角選單（⋮），選擇「安裝應用程式」或「加入主畫面」。",
			"inAppBrowserGuide": "目前在應用程式內建瀏覽器中，無法直接安裝。請點擊右上角選單選擇「在預設瀏覽器 / Safari 中開啟」後再安裝。",
			"copyUrl": "複製連結",
			"urlCopied": "已複製連結",
			"installedSuccess": "已加入到主畫面"
		},
		"_mfm": {
			"intro": "MFM 是 Misskey、Sharkey、Firefish、Akkoma 等軟體使用的標記語言。您可以在這裡查看可用的 MFM 語法。",
			"dummy": "歡迎來到 Pari Cafe",
			"mention": "提及",
			"mentionDescription": "使用 @ 符號加上使用者名稱來提及使用者。",
			"hashtag": "主題標籤",
			"hashtagDescription": "使用 # 符號加上文字來加入主題標籤。",
			"link": "連結",
			"linkDescription": "將任意文字顯示為指向指定 URL 的連結。",
			"bold": "粗體",
			"boldDescription": "將文字加粗以強調內容。",
			"small": "小字",
			"smallDescription": "以較小、較細的字體顯示內容。",
			"center": "置中",
			"centerDescription": "將內容置中顯示。",
			"inlineCode": "行內程式碼",
			"inlineCodeDescription": "在行內顯示程式碼。",
			"blockCode": "程式碼區塊",
			"blockCodeDescription": "以具有語法突顯的程式碼區塊顯示多行程式碼。",
			"quote": "引用",
			"quoteDescription": "將內容顯示為引用。",
			"emoji": "自訂表情符號",
			"emojiDescription": "以冒號包住自訂表情符號的名稱來顯示該表情符號。",
			"search": "搜尋",
			"searchDescription": "顯示已填入搜尋內容的搜尋框。",
			"flip": "翻轉",
			"flipDescription": "將內容水平或垂直翻轉。",
			"jelly": "動畫（果凍）",
			"jellyDescription": "為內容加入像果凍一樣晃動的動畫。",
			"tada": "動畫（登場）",
			"tadaDescription": "為內容加入慶祝登場的動畫。",
			"jump": "動畫（跳躍）",
			"jumpDescription": "讓內容跳躍。",
			"bounce": "動畫（彈跳）",
			"bounceDescription": "讓內容上下彈跳。",
			"shake": "動畫（抖動）",
			"shakeDescription": "讓內容抖動。",
			"twitch": "動畫（抽動）",
			"twitchDescription": "讓內容快速抽動。",
			"spin": "動畫（旋轉）",
			"spinDescription": "讓內容持續旋轉。",
			"x2": "大字",
			"x2Description": "將內容放大顯示。",
			"x3": "更大的字",
			"x3Description": "將內容進一步放大顯示。",
			"x4": "超大字",
			"x4Description": "將內容大幅放大顯示。",
			"blur": "模糊",
			"blurDescription": "模糊顯示內容，將游標移到內容上方時恢復清晰。",
			"font": "字體",
			"fontDescription": "設定顯示內容時使用的字體。",
			"rainbow": "彩虹色",
			"rainbowDescription": "以彩虹色顯示內容。",
			"sparkle": "閃光",
			"sparkleDescription": "為內容加入閃光粒子效果。",
			"rotate": "旋轉",
			"rotateDescription": "將內容旋轉指定角度。",
			"position": "位置",
			"positionDescription": "將內容移動指定距離。",
			"scale": "縮放",
			"scaleDescription": "依指定比例放大或縮小內容。",
			"foreground": "文字顏色",
			"foregroundDescription": "變更文字的顏色。",
			"background": "背景色",
			"backgroundDescription": "變更內容的背景色。",
			"plain": "純文字",
			"plainDescription": "停用內容中的所有 MFM 效果。"
		},
		"_signup": {
			"emailSent": "已發送確認郵件至您輸入的電子郵件地址（{email}）。請於 30 分鐘內開啟郵件中的連結完成註冊。",
			"approvalPending": "帳號已建立，正在等待審核。",
			"reasonInfo": "請輸入您想加入此伺服器的理由。",
			"backToRules": "返回規則",
			"emailAddressOptionalInfo": "可輸入用於接收審核結果通知的電子郵件地址（選填），該地址不會公開。",
			"completeRegistration": "完成註冊",
			"backToHome": "返回首頁",
			"trySignupAgain": "重新註冊",
			"noAccountYet": "還沒有帳號？",
			"copyInviteLink": "複製邀請連結",
			"passwordGuidance": "建議混合大小寫字母、數字與符號，並設定較長的密碼。",
			"showPassword": "顯示密碼",
			"hidePassword": "隱藏密碼",
			"reasonTooLong": "請控制在 1000 字以內",
			"captchaLoadFailed": "驗證碼載入失敗，請檢查網路環境或廣告攔截器後重試。",
			"homeTimelineEmptyHint": "您尚未追蹤任何使用者，或首頁時間軸目前沒有貼文。",
			"viewLocalTimeline": "查看本地時間軸",
			"_missing": {
				"invitationCode": "請輸入邀請碼",
				"username": "請輸入可用的使用者名稱",
				"email": "請輸入可用的電子郵件地址",
				"password": "請輸入密碼",
				"passwordRetype": "兩次輸入的密碼不一致",
				"reason": "請輸入加入理由",
				"reasonTooLong": "加入理由請控制在 1000 字以內",
				"captcha": "請完成人機驗證"
			},
			"_errors": {
				"captchaFailed": "人機驗證失敗，請重試。",
				"invitationCodeInvalid": "邀請碼無效。",
				"invitationCodeUsed": "此邀請碼已被使用。",
				"invitationCodeExpired": "此邀請碼已過期。",
				"invitationCodeLocked": "此邀請碼目前正由待確認的註冊佔用，請查收確認郵件或於 30 分鐘後重試。",
				"usernameUnavailable": "此使用者名稱無法使用，請更換其他名稱。",
				"emailUnavailable": "此電子郵件地址無法使用。",
				"emailSendFailed": "確認郵件發送失敗，請稍後再試。",
				"reasonTooLong": "加入理由請控制在 1000 字以內。",
				"linkExpired": "確認連結已過期（超過 30 分鐘），請重新註冊。",
				"linkInvalid": "確認連結無效或已使用。"
			}
		},
		"_permissions": {
			"write:admin:approve-user": "核准帳號註冊申請",
			"write:admin:decline-user": "拒絕帳號註冊申請"
		},
		"allowClickingNotifications": "允許點擊彈出式通知",
		"approvals": "審核",
		"registerApproveConfirm": "是否批准此註冊申請？",
		"registerApproveConfirmDescription": "此操作無法復原。批准後，將向該使用者傳送一封確認註冊已獲批准的電子郵件。",
		"approvalRequiredForSignup": "帳號註冊需要審核",
		"signupPendingApprovals": "帳號註冊審核",
		"pendingUserApprovals": "有使用者正在等待審核。",
		"approveAccount": "批准",
		"denyAccount": "拒絕並刪除帳號",
		"approved": "已批准",
		"notApproved": "未批准",
		"approvalStatus": "審核狀態",
		"approvalRequiredToRegister": "此伺服器目前實行註冊審核制。請輸入加入理由，只有獲准的申請者才能完成註冊。",
		"registerReason": "註冊理由",
		"registerHasNotBeenApprovedYet": "您的註冊申請尚未獲准，請稍後再試。如果您在註冊時填寫了電子郵件地址，申請獲准後將透過電子郵件通知您。",
		"registerApprovalEmailRecommended": "強烈建議將電子郵件地址設為帳號註冊必填項目，以便在註冊申請獲准後通知申請者。",
		"pariMisskeyAbout": "Pari Cafe 使用的是經過自訂的 Misskey 版本。",
		"timeTravel": "時光旅行",
		"timeTravelDescription": "查看指定日期與時間之前發布的貼文。",
		"undoPostForm": "復原",
		"clearPostForm": "清除",
		"pariPlusInfo": "使用 Pari Plus! 自訂的 Misskey",
		"pariPlusSystemSettings": "Pari Plus! 系統設定",
		"pariPlusNoteSettings": "Pari Plus! 貼文設定",
		"pariPlusAppearanceSettings": "Pari Plus! 外觀設定",
		"pariPlusFontPicker": "預設字體",
		"enableRenderingOptimization": "啟用算繪最佳化",
		"enableTranslateButton": "在貼文上顯示翻譯按鈕",
		"showDetailTimeWhenHover": "將游標停留在貼文時間戳記上時顯示詳細時間",
		"noteClickToOpen": "點擊貼文以開啟詳細資訊",
		"enableFallbackReactButton": "顯示備用反應按鈕",
		"enableMFMCheatsheet": "在發文表單中顯示 MFM 速查表",
		"enableUndoClearPostForm": "在發文表單中顯示復原和清除按鈕",
		"collapseNotesRepliedTo": "折疊回覆目標的貼文預覽",
		"alwaysCollapseRenotes": "一律折疊轉發",
		"collapseEverything": "折疊所有貼文",
		"collapseEverythingDescription": "啟用後，所有貼文都會折疊，點擊即可展開。",
		"disableReactionsViewer": "隱藏貼文上的表情反應",
		"collapsedUnexpectedLangs": "折疊使用非預期語言的貼文",
		"emojiAutoSpacing": "插入表情符號時自動加入空格",
		"renderEmojiInPostForm": "編輯框算繪表情",
		"renderEmojiInPostFormDescription": "在發文編輯框中直接顯示自訂表情圖片，而非表情代碼。",
		"clickToShowInstanceTickerWindow": "點擊實例標記以顯示實例資訊",
		"autoSpacing": "自動間距",
		"autoSpacingDescription": "使用瀏覽器在中日韓文字與英文字母、數字之間加入視覺間距。",
		"defaultLike": "預設按讚反應",
		"_dataRequest": {
			"label": "資料匯出",
			"title": "申請帳號資料",
			"warn": "每 3 天只能申請匯出一次資料。",
			"text": "資料準備好可供下載後，將透過此帳號註冊的電子郵件地址通知您。",
			"button": "申請匯出"
		},
		"pakki": "Pakki",
		"_pakki": {
			"betaNotice": "Pakki UI 目前處於 Beta 階段。",
			"commandPalettePlaceholder": "搜尋頁面或操作...",
			"openFullComposer": "在完整編輯器中開啟",
			"quickJump": "快速跳轉",
			"noResults": "沒有相符的項目",
			"toggleTheme": "切換配色",
			"wideView": "寬螢幕顯示",
			"fullscreenEditor": "全螢幕編輯",
			"exitFullscreenEditor": "離開全螢幕",
			"openSandbox": "在沙箱中開啟",
			"directOpen": "直接開啟",
			"sandboxDetails": "停用指令碼，網站仍可看到你的 IP",
			"sandboxLabel": "在 {instance} 內隔離瀏覽",
			"sandboxUnavailable": "此網頁無法在沙箱內顯示",
			"copyLinkFailed": "複製失敗，請手動複製連結",
			"preferenceSyncToggleFailed": "無法變更同步設定，請重試",
			"preferenceSyncSaveFailed": "已儲存在本機，尚未同步至其他裝置",
			"expandThread": "載入上文",
			"cancelThreadLoad": "載入中，點此取消",
			"retryThreadLoad": "重新載入上文",
			"collapseThread": "收起執行緒",
			"startConversation": "發起私訊",
			"selectParticipantsHint": "搜尋並選擇 1 位或多位成員（支援跨站組合）",
			"groupNameOptional": "群組名稱（純本站多人時生效）",
			"createGroupConfirmRemote": "遠端使用者無法加入純本站聊天室，也無法查看此前的站內歷史。是否改為用目前成員與對方建立跨站多人私訊？",
			"groupMembers": "對話成員",
			"pendingInvitations": "待處理群組邀請",
			"mentionListLabel": "提及使用者",
			"hapticFeedback": "觸覺回饋",
			"hapticFeedbackHint": "在支援的裝置上，切換底欄、長按、拖曳換位、按讚或選擇表情符號時會輕微震動。iPhone 上輕點底欄切換頁面可獲得回饋，長按貼文時不震動。",
			"pakkiFontSetting": "字體設定",
			"pakkiFontRcmd": "Pakki RCMD 組合",
			"pakkiFontReading": "內文",
			"pakkiFontInterface": "介面",
			"pakkiFontSystemStack": "系統西文字體 + 系統中文字體",
			"pakkiFontFallback": "裝置缺少指定字體時，會自動使用替代字體。",
			"pakkiFontSample": "窗外下著小雨，唱片剛好轉到 Blue in Green。",
			"pakkiFontSerif": "Pakki Serif 組合",
			"pakkiFontSans": "Pakki Sans 組合",
			"pakkiFontSystem": "跟隨系統預設",
			"pakkiContrastSetting": "Pakki 對比度",
			"pakkiContrastHigh": "高",
			"pakkiContrastMedium": "中",
			"pakkiContrastLow": "低",
			"expandCollapsedNotes": "展開 {n} 則回覆",
			"expandCollapsedNotesOne": "展開 1 則回覆",
			"collapseCollapsedNotes": "收起 {n} 則回覆",
			"collapseCollapsedNotesOne": "收起 1 則回覆",
			"expandMoreBranches": "另有 {n} 個分支",
			"expandMoreBranchesOne": "另有 1 個分支",
			"collapseMoreBranches": "收起 {n} 個分支",
			"collapseMoreBranchesOne": "收起 1 個分支",
			"viewBranchReplies": "此分支的 {n} 則回覆",
			"viewBranchRepliesOne": "此分支的 1 則回覆",
			"mediaBuffered": "已緩衝 {percent}%",
			"mediaSeek": "定位進度",
			"mediaPlay": "播放",
			"mediaPause": "暫停",
			"mediaMute": "靜音",
			"mediaUnmute": "取消靜音",
			"previous": "上一項",
			"moveUp": "上移",
			"moveDown": "下移",
			"moveUpItem": "上移第 {n} 項",
			"moveDownItem": "下移第 {n} 項",
			"safeMode": "安全模式",
			"enableStackingRouterView": "啟用堆疊路由檢視",
			"enableFolderPageView": "啟用資料夾分頁檢視",
			"enableWebTranslatorApi": "啟用瀏覽器內建翻譯 API",
			"axisPosition": "{axis} 位置",
			"importSource": "來源",
			"apiConsole": "API 主控台",
			"apiDoc": "API 文件",
			"testWebhookEvent": "測試 {event}",
			"botBadge": "機器人",
			"rawData": "原始資料",
			"userSuspended": "已凍結",
			"userSilenced": "已靜默",
			"welcomeToMisskey": "歡迎來到 Misskey！",
			"testCaptchaAlt": "測試驗證碼",
			"testCaptchaPassed": "測試驗證碼已通過！",
			"testCaptchaPrompt": "請輸入「ai-chan-kawaii」以通過驗證碼",
			"submit": "提交",
			"games": "遊戲",
			"invalidUrl": "無效的 URL",
			"adsByHost": "由 {host} 提供的廣告",
			"titleCopy": "{title}（複本）",
			"apiEndpoint": "介面端點",
			"apiParams": "參數（JSON 或 JSON5）",
			"apiWithCredential": "附帶憑證",
			"apiResponse": "回應",
			"notAUser": "不是使用者",
			"misskeyLogoAlt": "Misskey 標誌",
			"themeSwatchBackground": "背景色 {color}",
			"themeSwatchAccent": "強調色 {color}",
			"themeSwatchText": "文字色 {color}",
			"stateShown": "顯示",
			"stateHidden": "隱藏",
			"playPresetOmikuji": "抽籤",
			"playPresetQuiz": "問答",
			"playPresetTimelineViewer": "時間軸檢視器",
			"pleaseSaveFirst": "請先儲存",
			"apRequestsInboxReceived": "AP 請求：已接收（inboxReceived）",
			"apRequestsDeliverSucceeded": "AP 請求：投遞成功（deliverSucceeded）",
			"apRequestsDeliverFailed": "AP 請求：投遞失敗（deliverFailed）",
			"activeUsersHeatmap": "活躍使用者熱力圖",
			"retentionRate": "留存率",
			"federationSub": "訂閱",
			"federationPub": "發布",
			"statusWithValue": "狀態：{status}",
			"treasure": "寶藏",
			"specialThanks": "特別鳴謝",
			"wellKnownResources": "Well-known 資源",
			"refreshRequested": "已請求重新整理",
			"refreshMetadata": "重新整理中繼資料",
			"reversiCell": "格子 ({x}, {y})",
			"reversiSquare": "棋格 {pos}",
			"clickCookie": "點擊餅乾",
			"cookieAlt": "餅乾",
			"clicksCount": "點擊次數：{count}",
			"bubbleGameNext": "下一個",
			"gameOver": "遊戲結束",
			"bubbleModeNormal": "標準",
			"bubbleModeSquare": "方形",
			"bubbleModeYen": "日圓",
			"bubbleModeSweets": "甜點",
			"devBuild": "開發建置",
			"adminLastPosted": "最後發文",
			"adminOwner": "上傳者",
			"adminUserId": "使用者 ID",
			"adminMismatch": "輸入不符",
			"adminIpFirstSeen": "日期為首次記錄該 IP 位址的時間。",
			"adminCopyId": "複製 ID",
			"adminCopyJson": "複製 JSON",
			"adminAnnouncement": "新增公告",
			"adminEmoji": "新增表情符號",
			"adminDecoration": "新增大頭貼裝飾",
			"adminHeaders": "回應標頭",
			"adminSelectMode": "選取模式",
			"adminSelectAll": "全選",
			"adminSetCategory": "設定分類",
			"adminSetTag": "設定標籤",
			"adminAddTag": "新增標籤",
			"adminRemoveTag": "移除標籤",
			"adminSetLicense": "設定授權條款",
			"adminUpdatedFrom": "更新時間（起）",
			"adminUpdatedTo": "更新時間（迄）",
			"adminFirstPage": "第一頁",
			"adminPreviousPage": "上一頁",
			"adminNextPage": "下一頁",
			"adminLastPage": "最後一頁",
			"adminHeatmap": "熱度圖",
			"adminHeatmapSource": "熱度圖資料來源",
			"adminDeliver": "投遞",
			"adminInbox": "收件",
			"adminDeliverQueue": "投遞佇列",
			"adminInboxQueue": "收件佇列",
			"adminErrored": "發生錯誤的實例",
			"adminProcess": "處理",
			"adminWaiting": "等候中",
			"adminFailed": "失敗",
			"adminLatest": "最新",
			"adminData": "資料",
			"adminResult": "結果",
			"adminAttempts": "嘗試次數",
			"adminAttempt": "嘗試",
			"adminProgress": "進度",
			"adminSpent": "耗時",
			"adminProcessedAt": "處理時間",
			"adminFinishedAt": "完成時間",
			"adminFailedReason": "失敗原因",
			"adminCreated": "已建立",
			"adminProcessed": "已處理",
			"adminRead": "讀取",
			"adminWrite": "寫入",
			"adminUptime": "運作時間",
			"adminClientsBlocked": "阻塞的用戶端",
			"adminClientsConnected": "已連線的用戶端",
			"adminMemoryPeak": "記憶體使用峰值",
			"adminMemoryTotal": "記憶體總量",
			"adminMemoryUsed": "已用記憶體",
			"adminInbound": "接收",
			"adminOutFail": "傳送失敗",
			"adminOutSuccess": "傳送成功",
			"adminApRequests": "AP 請求",
			"adminEmailValidation": "驗證電子郵件地址有效性",
			"adminUseVerify": "使用 Verifymail.io API",
			"adminUseTrueMail": "使用 TrueMail API",
			"adminBannedDomains": "禁用的電子郵件網域",
			"adminBannedList": "禁用電子郵件網域清單",
			"adminLogIp": "記錄 IP 位址",
			"adminRemoteCleaning": "清理遠端貼文（實驗性）",
			"adminMeasurement": "評估 ID",
			"adminAuthKey": "驗證金鑰",
			"adminProAccount": "專業版帳號",
			"adminTrueMailInstance": "TrueMail API 實例",
			"adminSetup": "伺服器設定精靈",
			"adminOpenSetup": "開啟設定精靈",
			"adminPublicKey": "公開金鑰",
			"adminPrivateKey": "私密金鑰",
			"adminAccessKey": "存取金鑰",
			"adminSecretKey": "秘密金鑰",
			"adminForm": "表單",
			"adminSize": "大小",
			"adminCloudflareDocs": "Cloudflare 文件",
			"adminRole": "新角色",
			"adminSystemWebhook": "系統 Webhook",
			"adminDeepL": "DeepL 翻譯",
			"adminTestEmail": "測試郵件",
			"adminTestBody": "這是一封測試郵件。",
			"adminJobs": "工作",
			"adminMime": "MIME 類型",
			"adminPublicUrl": "公開連結",
			"adminOriginalUrl": "原始連結",
			"adminTestCaptcha": "測試驗證碼",
			"adminPathStyle": "強制使用路徑式 URL",
			"adminClientDistribution": "用戶端與 UI 分佈",
			"adminUiEdition": "Web / PWA 介面版本",
			"adminAccessPlatform": "存取載體（Web / PWA / App）",
			"adminClassicVue": "原版 Vue",
			"adminPlatformWeb": "Web",
			"adminPlatformPwa": "PWA",
			"adminPlatformApp": "App",
			"adminWindow10m": "10m",
			"adminWindow24h": "24h",
			"adminWindow7d": "7d",
			"adminDualUiUsers": "雙端",
			"adminPakkiInPwa": "PWA 中 Pakki",
			"adminClientStatsFootnote": "排除 Bot 帳號 · App 含 Misskey 與 Mastodon 用戶端 · 按登入本地使用者去重"
		},
		"_eventTab": {
			"sectionTitle": "時間軸活動分頁",
			"sectionDescription": "在時間軸最左側固定一個節日活動或年終回顧特設圖示分頁。",
			"enabled": "啟用活動分頁",
			"eventId": "活動識別（ID）",
			"eventIcon": "分頁圖示",
			"defaultTabLabel": "活動",
			"eventTitle": "標題（懸停提示 / 無障礙朗讀）",
			"localOnly": "僅對本地登入使用者顯示",
			"iconSparkle": "四芒星 (✦)",
			"iconCake": "蛋糕",
			"iconGift": "禮物",
			"iconConfetti": "禮花",
			"presetRecap2026": "Pari Cafe 2026 年度特調（recap-2026）"
		},
		"_recap": {
			"tabTitle": "Pari Cafe {year} 年度特調",
			"coverLead": "已與 Pari Cafe 相伴 {days} 天，開啟你的 {year} 年度記憶。",
			"enterButton": "開啟我的 {year}",
			"loading": "正在為你調製 {year} 年度回顧…",
			"loadFailed": "暫時無法載入年度回顧",
			"retry": "重試",
			"exit": "退出",
			"shareButton": "一鍵發文分享",
			"downloadPng": "下載高畫質 PNG"
		},
		"editHistory": "編輯歷史",
		"narrowVisibilityConfirmWarn": "可見範圍收窄後無法恢復為更公開的狀態，且此前已分發至部分遠端伺服器的副本可能不會自動收窄（如需從遠端撤回請直接刪除貼文）。是否繼續？",
		"editPollResetVotesConfirmWarn": "修改投票選項或多選模式將清空目前所有投票（修改前的票數將保留在編輯歷史中）。是否繼續？",
		"_emojiPalette": {
			"showRandomEmojis": "顯示隨機表情符號"
		}
	},
	"es-ES": {
		"searchThisUsersNotes": "Buscar en las notas de este usuario",
		"cancelFollowRequestConfirm": "¿Desea cancelar su solicitud de seguimiento a {name}?",
		"rejectFollowRequestConfirm": "¿Desea rechazar la solicitud de seguimiento de {name}?",
		"selectClip": "Seleccionar clip",
		"softwareName": "Nombre del software",
		"preprocessing": "Preparando",
		"uploadNFiles": "Subir {n} archivos",
		"readAllChatMessages": "Marcar todos los mensajes como leídos",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "{x} está activado ¿Te gustaría desactivar la sincronización y cambiar al modo manual?",
		"unselectFolder": "Deseleccionar carpeta",
		"dropHereToUpload": "Arrastra los archivos aquí para subirlos.",
		"uploadFolderDeletionConfirm": "Esta carpeta está designada como destino predeterminado para las subidas. Si la eliminas, dejará de ser el destino predeterminado y los archivos se subirán a la raíz.",
		"showMediaListByGridInWideArea": "Cuando el ancho de la pantalla sea grande, muestra la lista de multimedia uno al lado del otro.",
		"newNote": "Nuevas notas",
		"notificationSoundSettings": "Configuración del sonido de las notificaciones",
		"unsetMfa": "Desactivar la autenticación de dos factores",
		"unsetMfaConfirm": "¿Desea desactivar la autenticación de dos factores?",
		"removeFromAntenna": "Quitar de esta antena.",
		"removeNoteFromAntennaConfirm": "¿Quieres eliminar esta nota de '{name}'?",
		"disableShowingAnimatedImages_caption": "Si las imágenes animadas no se reproducen independientemente de esta configuración, es posible que la configuración de accesibilidad del navegador o del sistema operativo, los modos de ahorro de energía o funciones similares estén interfiriendo.",
		"needToRestartServerToApply": "Se requiere un reinicio para la aplicar los cambios",
		"cannotUploadBecauseUnallowedFileType": "Incapaz de subir el archivo debido a que es un tipo de archivo no autorizado.",
		"cannotUploadBecauseNoSuchFolder": "No se encuentra la carpeta de destino de la subida. Comprueba la configuración predeterminada de la carpeta de destino de la subida.",
		"pleaseAllowPushNotification": "Por favor, permita las notificaciones y la configuración del navegador.",
		"browserPushNotificationDisabled": "No se ha podido obtener permiso para enviar notificaciones.",
		"browserPushNotificationDisabledDescription": "No tienes permiso para enviar notificaciones desde {serverName}. Permite las notificaciones en la configuración de tu navegador y vuelve a intentarlo.",
		"cannotPreview": "No se pudo generar la vista previa",
		"custom": "Personalizado",
		"usersSearchNotAvailable": "La búsqueda de usuarios no está disponible.",
		"showRoleBadgesOfRemoteUsers": "Mostrar la insignia de rol asignada a los usuarios remotos.",
		"notifyUsers": "Cuentas con notificaciones activadas",
		"emailVerificationFailedError": "Se ha producido un error al confirmar tu dirección de correo electrónico. Es posible que el enlace haya caducado.",
		"cannotSelectSensitiveMedia": "No se puede seleccionar contenido sensible",
		"cannotSelectSensitiveMediaDescription": "Si te aparece este error sin haber marcado el contenido como sensible, es posible que el archivo se haya clasificado como tal de manera automática.\nSi no va en contra de las normas del servidor,  quita la marca de contenido sensible del archivo e inténtalo de nuevo.",
		"draft": "Borrador",
		"draftsAndScheduledNotes": "Borradores y notas programadas",
		"preferenceSyncConflictChoiceMerge": "Fusionar",
		"preferenceSyncConflictChoiceCancel": "Cancelar la activación de la sincronización",
		"textCount": "caracteres",
		"directMessage": "Chatear",
		"directMessage_short": "Mensajes",
		"compress": "Compresión de la imagen",
		"driveAboutTip": "En Drive, aparecerá una lista de los archivos que has subido en el pasado. <br> \nPuedes reutilizar estos archivos al adjuntarlos a notas, o puedes subir archivos por adelantado para publicarlos más tarde. <br> \n<b>Ten cuidado al eliminar un archivo, ya que no estará disponible en todos los lugares donde se utilizó (como notas, páginas, avatares, banners, etc.).</b> <br> \nTambién puedes crear carpetas para organizar tus archivos.",
		"scrollToClose": "Desliza para cerrar",
		"advice": "Consejos",
		"realtimeMode": "Modo en tiempo real",
		"turnItOn": "Activar",
		"turnItOff": "Desactivar",
		"emojiMute": "Silenciar emoji",
		"emojiUnmute": "No silenciar emoji",
		"muteX": "Silenciar {x}",
		"unmuteX": "Dejar de silenciar {x}",
		"abort": "Abortar",
		"tip": "Consejos y trucos",
		"redisplayAllTips": "Volver a mostrar todos \"Trucos y consejos\"",
		"hideAllTips": "Ocultar todos los \"Trucos y consejos\"",
		"defaultImageCompressionLevel": "Nivel de compresión de la imagen por defecto",
		"defaultImageCompressionLevel_description": "Baja, conserva la calidad de la imagen pero la medida del archivo es más grande. <br>Alta, reduce la medida del archivo pero también la calidad de la imagen.",
		"defaultCompressionLevel": "Nivel de compresión predeterminado",
		"defaultCompressionLevel_description": "Al reducir el ajuste se conserva la calidad, pero aumenta el tamaño del archivo.<br>Al aumentar el ajuste se reduce el tamaño del archivo, pero disminuye la calidad.",
		"inMinutes": "Minutos",
		"inDays": "Días",
		"safeModeEnabled": "El modo seguro está activado",
		"pluginsAreDisabledBecauseSafeMode": "El modo seguro está activado, por lo que todos los plugins están desactivados.",
		"customCssIsDisabledBecauseSafeMode": "El modo seguro está activado, por lo que no se aplica el CSS personalizado.",
		"themeIsDefaultBecauseSafeMode": "Mientras el modo seguro esté activado, se utilizará el tema predeterminado. Cuando se desactive el modo seguro, se volverá al tema original.",
		"thankYouForTestingBeta": "¡Gracias por tu colaboración en la prueba de la versión beta!",
		"createUserSpecifiedNote": "Mencionar al usuario (Nota Directa)",
		"schedulePost": "Programar una nota",
		"scheduleToPostOnX": "Programar una nota para {x}",
		"scheduledToPostOnX": "La nota está programada para el {x}.",
		"schedule": "Programar",
		"scheduled": "Programado",
		"widgets": "Widgets",
		"deviceInfo": "Información del dispositivo",
		"deviceInfoDescription": "Al realizar consultas técnicas, incluir la siguiente información puede ayudar a resolver el problema.",
		"youAreAdmin": "Eres administrador.",
		"frame": "Marco",
		"presets": "Predefinido",
		"zeroPadding": "Relleno cero",
		"nothingToConfigure": "No hay nada que configurar",
		"viewRenotedChannel": "Ver el canal al que te has suscrito",
		"previewingTheme": "Vista previa del tema",
		"previewingThemeRestore": "Regresar",
		"accessToken": "Token de acceso",
		"chooseEmojiPalette": "Seleccionar la paleta de emojis",
		"addToEmojiPalette": "Añadir a la paleta de emojis",
		"emojiPaletteAlreadyAddedConfirm": "Este emoji ya está incluido en esta paleta de emojis. ¿Quieres volver a añadirlo?",
		"append": "Añadir al final",
		"prepend": "Añadir al principio",
		"urlPreviewSensitiveList": "URL para restringir la visualización de miniaturas",
		"urlPreviewSensitiveListDescription": "Si se separan con un espacio, se interpretará como una condición «AND»; si se separan con un salto de línea, se interpretará como una condición «OR». Si se escriben entre barras, se interpretarán como expresiones regulares. Si se encuentra una coincidencia, no se mostrará la miniatura.",
		"pixelatedZoom": "Modo de ampliación para pixel art",
		"_imageEditing": {
			"_vars": {
				"caption": "Título del archivo",
				"filename": "Nombre de archivo",
				"filename_without_ext": "Nombre del archivo sin la extensión",
				"year": "Año de rodaje",
				"month": "Mes de la fotografía",
				"day": "Día de la fotografía",
				"hour": "Hora",
				"minute": "Minuto",
				"second": "Segundo",
				"camera_model": "Nombre de la cámara",
				"camera_lens_model": "Modelo de lente",
				"camera_mm": "Distancia focal",
				"camera_mm_35": "Distancia Focal (Equivalente a formato de 35mm)",
				"camera_f": "Apertura de diafragma",
				"camera_s": "Velocidad de Obturación",
				"camera_iso": "Sensibilidad ISO",
				"gps_lat": "Latitud",
				"gps_long": "Longitud"
			}
		},
		"_imageFrameEditor": {
			"title": "Edición de Fotos",
			"tip": "Decora tus imágenes con marcos y etiquetas que contengan metadatos.",
			"header": "Título",
			"footer": "Pie de página",
			"borderThickness": "Ancho del borde",
			"labelThickness": "Ancho de la etiqueta",
			"labelScale": "Escala de la Etiqueta",
			"centered": "Alinear al centro",
			"captionMain": "Pie de foto (Grande)",
			"captionSub": "Pie de foto (Pequeño)",
			"availableVariables": "Variables disponibles",
			"withQrCode": "Código QR",
			"backgroundColor": "Color de fondo",
			"textColor": "Color del texto",
			"font": "Fuente",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "¿Descartar cambios no guardados?",
			"failedToLoadImage": "Error al cargar la imagen"
		},
		"_compression": {
			"_quality": {
				"high": "Calidad alta",
				"medium": "Calidad media",
				"low": "Calidad baja"
			},
			"_size": {
				"large": "Tamaño grande",
				"medium": "Tamaño mediano",
				"small": "Tamaño pequeño"
			}
		},
		"_order": {
			"newest": "Más reciente primero",
			"oldest": "Más antiguos primero"
		},
		"_chat": {
			"messages": "Mensajes",
			"youAreNotAMemberOfThisRoomButInvited": "No eres participante en esta sala, pero has recibido una invitación. Por favor, acepta la invitación para unirte.",
			"doYouAcceptInvitation": "¿Aceptas la invitación?"
		},
		"_emojiPalette": {
			"paletteForMain": "Paleta principal",
			"paletteForReaction": "Paleta utilizada para las reacciones"
		},
		"_settings": {
			"driveBanner": "Puedes gestionar y configurar la unidad, comprobar su uso y configurar los ajustes de carga de archivos.",
			"pluginBanner": "Puedes ampliar las funciones del cliente con plugins. Puedes instalar plugins, configurarlos y gestionarlos individualmente.",
			"notificationsBanner": "Puede configurar los tipos y el alcance de las notificaciones del servidor y las notificaciones push.",
			"serviceConnection": "Integraciones",
			"serviceConnectionBanner": "Gestione y configure tokens de acceso y Webhooks para integrarse con aplicaciones o servicios externos.",
			"accountData": "Datos de la cuenta",
			"accountDataBanner": "Exportación e importación para gestionar los datos de la cuenta.",
			"muteAndBlockBanner": "Puedes configurar y gestionar ajustes para ocultar contenidos y restringir acciones a usuarios específicos.",
			"accessibilityBanner": "Puedes personalizar el aspecto y el comportamiento del cliente y configurar los ajustes para optimizar su uso.",
			"privacyBanner": "Puedes configurar opciones relacionadas con la privacidad de la cuenta, como la visibilidad del contenido, la posibilidad de descubrir la cuenta y la aprobación de seguimiento.",
			"securityBanner": "Puedes configurar opciones relacionadas con la seguridad de la cuenta, como la contraseña, los métodos de inicio de sesión, las aplicaciones de autenticación y Passkeys.",
			"preferencesBanner": "Puedes configurar el comportamiento general del cliente según tus preferencias.",
			"appearanceBanner": "Puedes configurar el aspecto y la visualización del cliente según tus preferencias.",
			"soundsBanner": "Puedes configurar los ajustes de sonido para la reproducción en el cliente.",
			"makeEveryTextElementsSelectable": "Hacer que todos los elementos de texto sean seleccionables",
			"enableHighQualityImagePlaceholders": "Mostrar marcadores de posición para imágenes de alta calidad",
			"uiAnimations": "Animaciones de la interfaz de usuario",
			"ifOff": "Si está desactivado",
			"enablePullToRefresh": "Tirar para actualizar",
			"enablePullToRefresh_description": "Si utilizas un ratón, arrastra mientras pulsas la rueda de desplazamiento.",
			"realtimeMode_description": "Establece una conexión con el servidor y actualiza el contenido en tiempo real. Esto puede aumentar el tráfico y el consumo de memoria.",
			"contentsUpdateFrequency": "Frecuencia de adquisición del contenido.",
			"contentsUpdateFrequency_description": "Cuanto mayor sea el valor, más se actualiza el contenido, pero disminuye el rendimiento y aumenta el tráfico y el consumo de memoria.",
			"contentsUpdateFrequency_description2": "Cuando el modo en tiempo real está activado, el contenido se actualiza en tiempo real independientemente de esta configuración.",
			"showUrlPreview": "Mostrar la vista previa de la URL",
			"showAvailableReactionsFirstInNote": "Mostrar las reacciones disponibles en la parte superior.",
			"showPageTabBarBottom": "Mostrar la barra de pestañas de la página en la parte inferior.",
			"emojiPaletteBanner": "Puedes registrar ajustes preestablecidos como paletas para que se muestren permanentemente en el selector de emojis, o personalizar el método de visualización del selector.",
			"enableAnimatedImages": "Habilitar imágenes animadas",
			"settingsPersistence_title": "Persistencia de la configuración",
			"settingsPersistence_description1": "Habilitar la persistencia de la configuración evita que se pierda la información de configuración.",
			"settingsPersistence_description2": "Es posible que no se pueda habilitar esta función dependiendo del entorno.",
			"autoplayEmbededPlayerOfUrlPreview": "Reproducir automáticamente los reproductores incrustados en las vistas previas de las URL",
			"expandUrlPreviewAutomatically": "Expandir automáticamente la vista previa de la URL"
		},
		"_preferencesProfile": {
			"manageProfiles": "Administrar perfiles",
			"shareSameProfileBetweenDevicesIsNotRecommended": "No recomendamos compartir el mismo perfil en varios dispositivos.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Si hay ajustes que deseas sincronizar en varios dispositivos, activa la opción «Sincronizar en varios dispositivos» individualmente para cada uno de ellos."
		},
		"_preferencesBackup": {
			"noBackupsFoundDescription": "No se han encontrado copias de seguridad creadas automáticamente, pero si has guardado manualmente un archivo de copia de seguridad, puedes importarlo y restaurarlo.",
			"selectBackupToRestore": "Selecciona una copia de seguridad para restaurar",
			"youNeedToNameYourProfileToEnableAutoBackup": "Se debe establecer un nombre de perfil para activar la copia de seguridad automática.",
			"autoPreferencesBackupIsNotEnabledForThisDevice": "La copia de seguridad automática de los ajustes no está activada en este dispositivo.",
			"backupFound": "Copia de seguridad de los ajustes encontrada ",
			"forceBackup": "Forzar una copia de seguridad de la configuración"
		},
		"_followApproval": {
			"groupTitle": "Aceptar seguimiento",
			"inactiveDescription": "Dado que todas las solicitudes de seguimiento pasarán a requerir aprobación, no se aplicarán los ajustes relacionados con el periodo. Si desactivas el sistema de aprobación de solicitudes de seguimiento, se volverán a aplicar los siguientes ajustes.",
			"title": "Habilitar la aprobación de seguidores de cuentas nuevas",
			"autoAcceptDescription": "Aunque tengas configurada la opción de aprobación de seguidores o hayas puesto en espera las solicitudes de seguimiento de cuentas nuevas, se aprobarán automáticamente las personas a las que tú sigues.",
			"description": "Las solicitudes de seguimiento de usuarios que no hayan transcurrido el periodo especificado se pondrán en espera. Esto no afecta a los seguidores actuales. Si tienes activada la aceptación automática de los usuarios a los que sigues, se aceptarán automáticamente.",
			"local": "Sigue a usuarios locales",
			"localDescription": "Se determinará en función del tiempo transcurrido desde la creación de la cuenta en este servidor.",
			"remote": "Seguimiento por parte de usuarios remotos",
			"remoteDescription": "No se tiene en cuenta la fecha y hora de creación en el servidor del destinatario, sino el tiempo transcurrido desde que este servidor reconoció por primera vez dicha cuenta.",
			"useDefault": "Utilizar valores predeterminados (actualmente desactivado)",
			"custom": "Específica un periodo",
			"period": "Plazo para la aprobación",
			"unit": "Unidad",
			"invalidPeriod": "El intervalo de tiempo no es correcto. Introduzca un intervalo de al menos 1 segundo, dentro del rango permitido."
		},
		"_accountSettings": {
			"requireSigninToViewContentsDescription2": "El contenido no se mostrará en vistas previas de URL (OGP), incrustado en páginas web o en servidores que no admitan citas de notas.",
			"requireSigninToViewContentsDescription3": "Estas restricciones pueden no aplicarse a los contenidos federados de otros servidores remotos.",
			"makeNotesFollowersOnlyBefore": "Hacer que las notas antiguas sólo se muestren a los seguidores",
			"makeNotesFollowersOnlyBeforeDescription": "Mientras esta función esté activada, sólo los seguidores podrán ver las notas que hayan superado la fecha y hora establecidas o que hayan estado visibles durante un tiempo determinado. Cuando se desactive, también se restablecerá el estado de publicación de la nota.",
			"makeNotesHiddenBefore": "Hacer privadas las notas antiguas ",
			"makeNotesHiddenBeforeDescription": "Mientras esta función esté activada, las notas que hayan pasado la fecha y hora fijadas o hayan transcurrido el tiempo establecido sólo serán visibles para ti (se harán privadas). Si la desactivas, también se restablecerá el estado público de las notas.",
			"mayNotEffectForFederatedNotes": "Notas federadas por un servidor remoto pueden no verse afectadas.",
			"mayNotEffectSomeSituations": "Estas restricciones son simplificadas. Pueden no aplicarse en algunas situaciones, como cuando se visualiza en un servidor remoto o durante la moderación.",
			"notesHavePassedSpecifiedPeriod": "Notas publicadas durante el siguiente tiempo específico",
			"notesOlderThanSpecifiedDateAndTime": "Notas antes de la fecha y hora especificadas"
		},
		"_abuseUserReport": {
			"forward": "Reenviar",
			"forwardDescription": "Reenvía el informe a un servidor/instancia remoto como cuenta anónima del sistema.",
			"resolve": "Resuelto",
			"resolveTutorial": "Si el contenido del informe es legítimo, selecciona \"Aceptar\" para marcarlo como resuelto.\nSi el contenido del informe es ilegítimo, selecciona \"Rechazar\" para ignorarlo."
		},
		"_delivery": {
			"status": "Estado de la entrega",
			"resume": "Resumen de entrega",
			"_type": {
				"manuallySuspended": "Suspendido manualmente",
				"goneSuspended": "El servidor se ha suspendido debido a la eliminación del servidor",
				"autoSuspendedForNotResponding": "El servidor se suspende debido a que el servidor no responde.",
				"softwareSuspended": "Suspendido porque este software ya no se distribuye a"
			}
		},
		"_announcement": {
			"autoArchiveAt": "Fecha y hora del archivo automático",
			"autoArchiveAtDescription": "Una vez pasada la fecha y la hora indicadas, este aviso se archivará automáticamente. Si se deja en blanco, no se archivará automáticamente.",
			"autoArchiveAtMustBeInFuture": "Especifica una fecha y hora para el archivo automático posteriores a la actual."
		},
		"_serverSettings": {
			"reactionsBufferingDescription": "Cuando se activa, el rendimiento durante la creación de reacciones mejorará considerablemente, reduciendo la carga de la base de datos. Sin embargo, aumentará el uso de memoria de Redis.",
			"remoteNotesCleaning": "Limpieza automática de notas (publicaciones) remotas",
			"remoteNotesCleaning_description": "Al habilitar esta opción, se limpiarán periódicamente las entradas remotas antiguas que no se consultan, lo que evitará que la base de datos se sature.",
			"remoteNotesCleaningMaxProcessingDuration": "Tiempo máximo de funcionamiento continuo del proceso de limpieza",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Días mínimos para conservar las notas",
			"inquiryUrl": "URL de consulta ",
			"inquiryUrlDescription": "Especifica una URL para el formulario de consulta al responsable del servidor o una página web para la información de contacto.",
			"openRegistration": "Registros Abiertos",
			"openRegistrationWarning": "Abrir registros conlleva riesgos. Se recomienda solo habilitarlos si tienes un sistema en el cual puedes monitorear continuamente el servidor y respondes inmediatamente en caso de que haya cualquier problema.",
			"thisSettingWillAutomaticallyOffWhenModeratorsInactive": "Si no se ha detectado por un tiempo actividad de un moderador, este ajuste será automáticamente desactivado para prevenir el spam. ",
			"deliverSuspendedSoftware": "Software suspendido.",
			"deliverSuspendedSoftwareDescription": "Puede especificar un rango de nombres y versiones del software del servidor para detener la entrega, por ejemplo, debido a vulnerabilidades. Esta información sobre la versión la proporciona el servidor y su fiabilidad no está garantizada. Se puede utilizar una especificación de rango  para especificar una versión, pero se recomienda especificar una versión previa, como >= 2024.3.1-0, ya que especificar >= 2024.3.1 no incluirá versiones personalizadas como 2024.3.1-custom.0.",
			"singleUserMode": "Modo de usuario único",
			"singleUserMode_description": "Si eres el único usuario de este servidor, activar este modo optimizará su rendimiento.",
			"signToActivityPubGet": "Firmar  solicitudes  GET de Activitypub.",
			"signToActivityPubGet_description": "Normalmente, debería estar activada. Deshabilitarlo puede mejorar los problemas relacionados con la federación, pero por otro lado podría deshabilitar la federación hacia otros servidores.",
			"proxyRemoteFiles": "Proxy de archivos remotos",
			"proxyRemoteFiles_description": "Cuando se activa, el servidor proxy  sirve archivos remotos. Esto es útil para generar miniaturas de imágenes y proteger la privacidad del usuario.",
			"allowExternalApRedirect": "Permitir redirecciones para consultas vía ActivityPub",
			"allowExternalApRedirect_description": "Si se activa, otros servidores pueden consultar contenidos de terceros a través de este servidor, pero esto puede dar lugar a la suplantación de contenidos.",
			"userGeneratedContentsVisibilityForVisitor": "Visibilidad de contenido generado por un usuario a invitados",
			"userGeneratedContentsVisibilityForVisitor_description": "Esto es útil para evitar problemas causados por contenidos remotos inapropiados que no estén bien moderados y que se publiquen involuntariamente en Internet a través de su propio servidor.",
			"userGeneratedContentsVisibilityForVisitor_description2": "Publicar incondicionalmente todo el contenido del servidor en Internet, incluido el contenido remoto recibido por el servidor, es arriesgado. Esto es especialmente importante para los invitados que desconocen la naturaleza distribuida del contenido, ya que pueden creer erróneamente que incluso el contenido remoto es contenido creado por usuarios en el servidor.",
			"restartServerSetupWizardConfirm_title": "¿Reiniciar el asistente de configuración del servidor?",
			"restartServerSetupWizardConfirm_text": "Algunas configuraciones actuales se restablecerán",
			"entrancePageStyle": "Estilo de la página de inicio",
			"showTimelineForVisitor": "Mostrar la línea de tiempo",
			"showActivitiesForVisitor": "Mostrar actividades",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Todo es público.",
				"localOnly": "Sólo se publica el contenido local, el remoto se mantiene privado",
				"none": "Todo es privado"
			}
		},
		"_role": {
			"preserveAssignmentOnMoveAccount": "Preservar los roles asignados durante la migración",
			"preserveAssignmentOnMoveAccount_description": "Si está activada, este rol se transferirá a la cuenta de destino cuando se migre una cuenta con este rol.",
			"_options": {
				"maxFileSize": "Tamaño máximo de archivo que se puede cargar.",
				"maxFileSize_caption": "Los proxies inversos o las CDN pueden tener diferentes valores de configuración aguas arriba.",
				"maxFileSize_caption2": "El tamaño máximo de archivo para todo el servidor está fijado en {max}. Para poder subir archivos de mayor tamaño, modifica este valor en el archivo de configuración de Misskey.",
				"canUpdateBioMedia": "Puede editar un icono o una imagen de fondo (banner)",
				"canSearchUsers": "Uso de la búsqueda de usuarios",
				"canCreateChannel": "Puede crear canales",
				"canImportAntennas": "Permitir la importación de antenas",
				"canImportBlocking": "Permitir la importación de bloqueos",
				"canImportFollowing": "Permitir la importación de seguidos",
				"canImportMuting": "Permitir la importación de silenciados",
				"canImportUserLists": "Permitir la importación de listas",
				"chatAvailability": "Permitir Chats",
				"uploadableFileTypes": "Tipos de archivos que se pueden cargar.",
				"uploadableFileTypes_caption": "Especifica los tipos MIME/archivos permitidos. Se pueden especificar varios tipos MIME separándolos con una nueva línea, y se pueden especificar comodines con un asterisco (*). (por ejemplo, image/*)",
				"uploadableFileTypes_caption2": "Es posible que no se detecten algunos tipos de archivos. Para permitir estos archivos, añade {x} a la especificación.",
				"noteDraftLimit": "Número de posibles borradores de notas del servidor",
				"scheduledNoteLimit": "Máximo número de notas programadas que se pueden crear simultáneamente.",
				"watermarkAvailable": "Disponibilidad de la función de marca de agua"
			},
			"_condition": {
				"isExplorable": "Hacer que la cuenta sea visible en las búsquedas"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "La detección de contenidos sensibles se ha externalizado a un servicio externo (sensitive-detector). Para utilizar esta función, es necesario configurar por separado un servicio «sidecar» y establecer los datos de conexión que se indican a continuación. Si no se configuran los datos de conexión, no se realizará la detección (se tratará como contenido no sensible).",
			"apiUrl": "URL de conexión al servicio de verificación",
			"apiUrlDescription": "URL base del servicio «sensitive-detector» (por ejemplo: http://localhost:3009). Si te conectas a un servicio situado en una red privada, debes permitir la red de destino en el parámetro «allowedPrivateNetworks» del archivo de configuración. Si utilizas un proxy, configura también el parámetro «proxyBypassHosts». Si se deja en blanco, no se realizará la evaluación de datos sensibles.",
			"apiKey": "Clave API",
			"apiKeyDescription": "Introduce este dato si se ha configurado la autenticación (token Bearer) en el servicio de validación. Si no se ha configurado, déjalo en blanco.",
			"timeout": "Tiempo de espera (milisegundos)",
			"timeoutDescription": "Duración del tiempo de espera para cada solicitud de resolución.",
			"maxImagesPerRequest": "Número máximo de imágenes por solicitud",
			"maxImagesPerRequestDescription": "Es el número máximo de imágenes que se pueden enviar en una sola solicitud al analizar varios fotogramas, como en un vídeo. Las imágenes que superen este límite se dividirán y se enviarán de forma secuencial. Configúralo de manera que no se supere el valor de «maxParts» de sensitive-detector (por defecto: 10). Si se supera este límite, todas las imágenes de ese fragmento se considerarán no sensibles."
		},
		"_theme": {
			"copyThemeCode": "Copiar el código del tema",
			"instanceTheme": "Tema del servidor (o también denominado: tema de la instancia)"
		},
		"_sfx": {
			"chatMessage": "Mensajes del Chat"
		},
		"_soundSettings": {
			"driveFileError": "No puedo cargar el sonido. Por favor cambia la configuración."
		},
		"_time": {
			"month": "Mes(es)"
		},
		"_permissions": {
			"write:admin:unset-mfa": "Desactivar la autenticación de dos factores del usuario",
			"read:chat": "Explorar Chats"
		},
		"_auth": {
			"accepted": "Acceso concedido.",
			"scopeUser": "Operar como el siguiente usuario",
			"byClickingYouWillBeRedirectedToThisUrl": "Cuando el acceso es concedido, serás automáticamente redireccionado a la siguiente URL",
			"alreadyAuthorized": "Esta aplicación ya ha obtenido acceso."
		},
		"_widgetOptions": {
			"showHeader": "Mostrar encabezados",
			"transparent": "Hacer fondo transparente",
			"height": "Altura",
			"_button": {
				"colored": "Color"
			},
			"_clock": {
				"size": "Tamaño",
				"thickness": "Grosor de la aguja",
				"thicknessThin": "Delgada",
				"thicknessMedium": "Normal",
				"thicknessThick": "Gruesa",
				"graduations": "Marcas del dial",
				"graduationDots": "Puntos",
				"graduationArabic": "Números decimales",
				"fadeGraduations": "Desvanecer la escala",
				"sAnimation": "Animación de la manecilla de los segundos",
				"sAnimationElastic": "Real",
				"sAnimationEaseOut": "Suave",
				"twentyFour": "Formato 24 horas",
				"labelTime": "Hora",
				"labelTz": "Zona horaria",
				"labelTimeAndTz": "Hora y zona horaria",
				"timezone": "Zona horaria",
				"showMs": "Mostrar milisegundos",
				"showLabel": "Mostrar etiqueta"
			},
			"_jobQueue": {
				"sound": "Reproducir sonido"
			},
			"_rss": {
				"url": "URL del canal RSS",
				"refreshIntervalSec": "Intervalo de actualización (En segundos)",
				"maxEntries": "Número máximo de elementos a mostrar"
			},
			"_rssTicker": {
				"shuffle": "Orden de visualización aleatorio",
				"duration": "Velocidad de desplazamiento del baner (En segundos)",
				"reverse": "Desplázate en la dirección opuesta."
			},
			"_birthdayFollowings": {
				"period": "Duración"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "Hay archivos que no se han cargado, ¿deseas descartarlos y cerrar el formulario?",
			"uploaderTip": "El archivo aún no se ha cargado. Desde el menú de archivos, puedes cambiar el nombre, recortar la imagen, añadir una marca de agua y configurar la compresión, entre otras opciones. Los archivos se suben automáticamente al publicar una nota.",
			"showHowToUse": "Mostrar el tutorial  de este formulario",
			"_howToUse": {
				"content_title": "Cuerpo",
				"content_description": "Introduce aquí el contenido que deseas publicar.",
				"toolbar_title": "Barras de herramientas",
				"toolbar_description": "Puedes adjuntar archivos o realizar encuestas, añadir anotaciones o hashtags e insertar emojis o menciones.",
				"account_title": "Menú de la cuenta",
				"account_description": "Puedes cambiar entre cuentas para publicar o ver una lista de borradores y publicaciones programadas guardadas en tu cuenta.",
				"visibility_title": "Visibilidad",
				"visibility_description": "Puedes configurar la visibilidad de tus notas.",
				"menu_title": "Menú",
				"menu_description": "Puedes realizar otras acciones, como guardar borradores, programar publicaciones y configurar reacciones.",
				"submit_title": "Botón de publicar",
				"submit_description": "Publica tus notas pulsando este botón. También puedes publicar utilizando Ctrl + Intro / Cmd + Intro."
			}
		},
		"_profile": {
			"followedMessage": "Mensaje cuando te han seguido",
			"followedMessageDescription": "Puedes establecer un mensaje de bienvenida para nuevos seguidores.",
			"followedMessageDescriptionForLockedAccount": "Si apruebas manualmente seguidores, el mensaje se mostrará al seguidor en el momento de la aprobación."
		},
		"_pages": {
			"enterSectionTitle": "Escribe el título de la sección"
		},
		"_notification": {
			"scheduledNotePosted": "Una nota programada ha sido publicada",
			"scheduledNotePostFailed": "Ha fallado la publicación de una nota programada",
			"chatRoomInvitationReceived": "Invitado a la sala de chat.",
			"likedBySomeUsers": "{n} usuarios les gustó tu nota",
			"flushNotification": "Limpiar notificaciones",
			"exportOfXCompleted": "La exportación de {x} ha sido completada.",
			"login": "Alguien ha iniciado sesión",
			"createToken": "Token de acceso creado",
			"createTokenDescription": "Si no tienes ni idea, elimina el token de acceso a través de \"{text}\".",
			"_types": {
				"scheduledNotePosted": "Publicación programada con éxito",
				"scheduledNotePostFailed": "Publicación programada fallida",
				"chatRoomInvitationReceived": "Invitado a la sala de chat.",
				"exportCompleted": "La exportación se ha completado",
				"createToken": "Crear tokens de acceso"
			}
		},
		"_deck": {
			"columnGap": "Margen entre columnas",
			"deckMenuPosition": "Posición del menú Deck",
			"navbarPosition": "Posición de la barra de navegación",
			"newNoteNotificationSettings": "Configuración de las notificaciones para notas nuevas",
			"enableSyncBetweenDevicesForProfiles": "Activar la sincronización de la información de perfiles entre dispositivos.",
			"showHowToUse": "Ver la descripción de la interfaz de usuario",
			"_howToUse": {
				"addColumn_title": "Añadir columna",
				"addColumn_description": "Puede seleccionar y añadir tipos de columnas.",
				"settings_title": "Configuración de la interfaz de usuario",
				"settings_description": "Puedes configurar la interfaz de usuario en detalle.",
				"switchProfile_title": "Cambiar de perfil",
				"switchProfile_description": "Puedes guardar diseños de interfaz de usuario como perfiles y cambiar entre ellos en cualquier momento."
			},
			"_columns": {
				"clip": "Clip"
			}
		},
		"_webhookSettings": {
			"modifyWebhook": "Editar webhook",
			"trigger": "Disparador",
			"_systemEvents": {
				"abuseReport": "Cuando se recibe un nuevo informe de moderación",
				"abuseReportResolved": "Cuando se resuelve un informe de moderación",
				"inactiveModeratorsWarning": "Cuando un moderador ha estado inactivo por un tiempo",
				"inactiveModeratorsInvitationOnlyChanged": "Cuando un moderador ha estado inactivo durante un tiempo, y el servidor se cambia a sólo por invitación"
			},
			"deleteConfirm": "¿Estás seguro de querer eliminar el Webhook?",
			"testRemarks": "Haz clic en el botón de la derecha del switch para mandar una prueba Webhook con datos ficticios"
		},
		"_abuseReport": {
			"_notificationRecipient": {
				"createRecipient": "Añadir destinatario a los informes",
				"modifyRecipient": "Editar un destinatario en el informe de moderación\n",
				"recipientType": "Tipo de notificación",
				"_recipientType": {
					"_captions": {
						"mail": "Enviar un correo electrónico a todos los moderadores cuando reciban un informe de moderación",
						"webhook": "Enviar una notificación al SystemWebhook cuando se reciba o se resuelva un informe de moderación"
					}
				},
				"notifiedUser": "Usuarios a notificar",
				"notifiedWebhook": "Webhook a utilizar",
				"deleteConfirm": "¿Estás seguro de que deseas borrar el destinatario del informe de moderación?"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "Borrar la cola de trabajos",
			"promoteQueue": "Reintentar el trabajo en la cola",
			"updateRemoteInstanceNote": "Nota de moderación de una instancia remota actualizada",
			"forwardAbuseReport": "Informe reenviado",
			"updateAbuseReportNote": "Nota de moderación de un informe actualizada",
			"unsetMfa": "Desactivar la autenticación de dos factores del usuario",
			"createSystemWebhook": "Crear un SystemWebhook",
			"updateSystemWebhook": "Actualizar SystemWebhook ",
			"deleteSystemWebhook": "Borrar SystemWebHook",
			"createAbuseReportNotificationRecipient": "Crear un destinatario para el informe de moderación",
			"updateAbuseReportNotificationRecipient": "Destinatario de los informes actualizados",
			"deleteAbuseReportNotificationRecipient": "Destinatario de los informes borrado",
			"deleteAccount": "Cuenta Borrada",
			"deletePage": "Página borrada",
			"deleteFlash": "Juego borrado",
			"deleteGalleryPost": "Publicación de la galería, eliminada",
			"deleteChatRoom": "Borrar  sala del chat",
			"updateProxyAccountDescription": "Actualizar la descripción de la cuenta proxy"
		},
		"_fileViewer": {
			"usage": "Utilizado"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "Ocultar las miniaturas de las vistas previas de URL",
				"description": "Las imágenes en miniatura de la vista previa de URL no se pueden cargar "
			},
			"_disableUrlPreview": {
				"title": "Desactivar la vista previa de las URL",
				"description": "Desactiva la función de previsualización de la URL. A diferencia de solo las imágenes en miniatura, esta función  reduce la carga de la propia información vinculada."
			}
		},
		"_hemisphere": {
			"caption": "Usado en algunos clientes para determinar la estación del año"
		},
		"_reversi": {
			"gameSettings": "Configuración del juego",
			"chooseBoard": "Elegir tablero",
			"blackOrWhite": "Negras/Blancas",
			"blackIs": "{name} juega con negras",
			"thisGameIsStartedSoon": "El juego comenzará en breve",
			"waitingForOther": "Esperando el turno del adversario",
			"waitingForMe": "Esperando tu turno",
			"waitingBoth": "Prepárate",
			"ready": "Listo",
			"cancelReady": "No estoy listo",
			"opponentTurn": "Turno del oponente",
			"myTurn": "¡Tu turno!",
			"turnOf": "Le toca a {name}",
			"pastTurnOf": "Turno de {name}",
			"surrender": "Rendirse",
			"surrendered": "Te has rendido",
			"timeout": "Se acabó el tiempo",
			"drawn": "Empate",
			"black": "Negras",
			"white": "Blancas",
			"turnCount": "Turno {count}",
			"myGames": "Mis rondas",
			"allGames": "Todos los juegos",
			"ended": "Finalizado",
			"playing": "Jugando actualmente",
			"isLlotheo": "El que tenga menos fichas gana (LLoTheO)",
			"loopedMap": "Mapa en bucle",
			"canPutEverywhere": "Las fichas se pueden poner a cualquier lugar\n",
			"timeLimitForEachTurn": "Tiempo límite por jugada.",
			"freeMatch": "Partida libre",
			"lookingForPlayer": "Buscando oponente",
			"gameCanceled": "La partida ha sido cancelada.",
			"shareToTlTheGameWhenStart": "Compartir la partida en la línea de tiempo cuando comience ",
			"iStartedAGame": "¡La partida ha comenzado!",
			"opponentHasSettingsChanged": "El oponente ha cambiado su configuración",
			"allowIrregularRules": "Reglas irregulares (completamente libre)",
			"disallowIrregularRules": "Sin reglas irregulares ",
			"showBoardLabels": "Mostrar el número de línea y la letra de columna en el tablero de juego.",
			"useAvatarAsStone": "Usar los avatares de los usuarios como fichas\n"
		},
		"_offlineScreen": {
			"title": "Fuera de línea. No se puede conectar con el servidor",
			"header": "Incapaz de conectar con el servidor"
		},
		"_urlPreviewSetting": {
			"title": "Configuración para la previsualización de la URL",
			"enable": "Activar la vista previa de URL",
			"allowRedirect": "Permitir la redirección de la visualización previa",
			"allowRedirectDescription": "Si una URL tiene una redirección establecida, puede activar esta función para seguir la redirección y mostrar una vista previa del contenido redirigido. Si se desactiva, se ahorrarán recursos del servidor, pero no se mostrará el contenido redirigido.",
			"timeoutDescription": "Si se tarda más de este valor en obtener la vista previa, ésta no se generará.",
			"maximumContentLengthDescription": "Si Content-Length es superior a este valor, no se generará la vista previa.",
			"requireContentLength": "Genere la vista previa sólo si puede obtener Content-Length",
			"requireContentLengthDescription": "Si el otro servidor no devuelve Content-Length, no se generará la vista previa.",
			"userAgentDescription": "Establece el User-Agent que se utilizará al recuperar vistas previas. Si se deja en blanco, se utilizará el User-Agent por defecto.",
			"summaryProxy": "Proxy endpoints para generar vistas previas",
			"summaryProxyDescription": "La vista previa se genera usando Summaly proxy, no la genera el mismo Misskey.",
			"summaryProxyDescription2": "Los siguientes parámetros se vinculan al proxy como cadena de consulta (query string). Si el proxy no los admite, los valores se ignoran."
		},
		"_contextMenu": {
			"title": "Menú contextual",
			"app": "Aplicación",
			"appWithShift": "Aplicación con la tecla shift",
			"native": "Interfaz nativa (del navegador web)"
		},
		"_gridComponent": {
			"_error": {
				"requiredValue": "Este valor es obligatorio",
				"columnTypeNotSupport": "La validación con expresión regular sólo se admite para columnas de tipo:texto.",
				"patternNotMatch": "Este valor no coincide con el patrón en {pattern}",
				"notUnique": "Este valor debe ser único"
			}
		},
		"_roleSelectDialog": {
			"notSelected": "No seleccionado"
		},
		"_customEmojisManager": {
			"_gridCommon": {
				"copySelectionRows": "Copiar filas seleccionadas",
				"copySelectionRanges": "Copiar selección",
				"deleteSelectionRows": "Borrar las líneas seleccionadas",
				"deleteSelectionRanges": "Borrar las filas de la selección",
				"searchSettings": "Ajustes de búsqueda",
				"searchSettingCaption": "Establecer criterios de búsqueda detallados.",
				"searchLimit": "Límite de resultados",
				"sortOrder": "Ordenar",
				"registrationLogs": "Log de registros ",
				"registrationLogsCaption": "Los registros se mostrarán al actualizar o borrar Emojis. Desaparecerán después de actualizarlos o eliminarlos, pasar a una nueva página o recargar.",
				"alertEmojisRegisterFailedDescription": "No se ha podido actualizar o borrar el emoji. Por favor comprueba el log del registro para más detalles."
			},
			"_logs": {
				"showSuccessLogSwitch": "Mostrar registro de éxito",
				"failureLogNothing": "No hay log de fallos",
				"logNothing": "No hay logs"
			},
			"_remote": {
				"selectionRowDetail": "Detalle de la línea seleccionada",
				"importSelectionRows": "Importar las líneas seleccionadas",
				"importSelectionRangesRows": "Importar las filas seleccionadas",
				"importEmojisButton": "Importar los Emojis marcados",
				"confirmImportEmojisTitle": "Importar Emojis",
				"confirmImportEmojisDescription": "Importar {count} Emoji(s) recibidos del servidor remoto. Por favor, presta mucha atención a la licencia del Emoji. ¿Estás seguro de continuar?"
			},
			"_local": {
				"tabTitleList": "Lista de emojis registrados",
				"tabTitleRegister": "Registro de Emojis",
				"_list": {
					"emojisNothing": "No hay Emojis registrados",
					"markAsDeleteTargetRows": "Marcar las filas seleccionadas como objetivo a eliminar",
					"markAsDeleteTargetRanges": "Selección de filas para su eliminación",
					"alertUpdateEmojisNothingDescription": "No hay Emojis actualizados",
					"alertDeleteEmojisNothingDescription": "No hay Emojis para borrar",
					"confirmMovePage": "¿Quieres cambiar de página?",
					"confirmChangeView": "¿De verdad quieres cambiar la vista?",
					"confirmUpdateEmojisDescription": "Actualizar {count} Emoji(s). ¿Deseas continuar?",
					"confirmDeleteEmojisDescription": "Borrar {count} Emoji(s) seleccionados. ¿Deseas continuar?",
					"confirmResetDescription": "Se restablecerán todos los cambios hechos hasta ahora.",
					"confirmMovePageDesciption": "Se han realizado cambios en los Emojis de esta página.\nSi abandonas la página sin guardar, se descartarán todos los cambios realizados en esta página.",
					"dialogSelectRoleTitle": "Buscar Emojis por rol"
				},
				"_register": {
					"uploadSettingTitle": "Ajustes de carga",
					"uploadSettingDescription": "En esta pantalla, puedes configurar el comportamiento al cargar Emojis.",
					"directoryToCategoryLabel": "Introduce el nombre del directorio en el campo \"categoría\"",
					"directoryToCategoryCaption": "Cuando arrastres y sueltes un directorio, introduce el nombre del directorio en el campo \"categoría\".",
					"confirmRegisterEmojisDescription": "Registra los Emojis de la lista como nuevos Emojis personalizados. ¿Estás seguro de continuar? (Para evitar sobrecargas, sólo {count} Emoji(s) en una sola operación)",
					"confirmClearEmojisDescription": "Descartar las ediciones y borrar los Emojis de la lista. ¿Estás seguro de continuar?",
					"confirmUploadEmojisDescription": "Cargar los {count} archivo(s) arrastrado(s) y soltado(s) en la unidad. ¿Estás seguro de continuar?"
				}
			}
		},
		"_embedCodeGen": {
			"title": "Personalizar el código de incrustación",
			"header": "Mostrar encabezados",
			"autoload": "Cargar más automáticamente (no recomendado)",
			"maxHeight": "Altura máxima",
			"maxHeightDescription": "0 desactiva el ajuste del valor máximo. Para evitar que el widget siga creciendo verticalmente, especifica algún valor.",
			"maxHeightWarn": "El límite de altura máxima está desactivado (0). Si esto no estaba previsto, establece la altura máxima en algún valor.",
			"previewIsNotActual": "La visualización difiere de la incrustación real porque excede el rango mostrado en la pantalla de vista previa.",
			"rounded": "Bordes Redondeados",
			"border": "Añadir un borde al marco exterior",
			"applyToPreview": "Aplicar a la vista previa",
			"generateCode": "Crear el código para incrustar",
			"codeGenerated": "El código ha sido generado",
			"codeGeneratedDescription": "Pegue el código generado en su sitio web para incrustar el contenido."
		},
		"_selfXssPrevention": {
			"warning": "Advertencia",
			"title": "\"Pegar algo en esta pantalla\" es un timo.",
			"description1": "Si pegas algo aquí, un usuario malintencionado podría secuestrar tu cuenta o robar tu información personal.",
			"description2": "Si no entiendes que estás pegando exactamente, %cdetente ahora mismo y cierra esta ventana",
			"description3": "Para más información visita esto {link}"
		},
		"_remoteLookupErrors": {
			"_federationNotAllowed": {
				"title": "Incapaz de comunicarse con este servidor.",
				"description": "Es posible que se haya desactivado la comunicación con este servidor o que haya sido bloqueado.\nPonte en contacto con el administrador del servidor.."
			},
			"_uriInvalid": {
				"title": "La URI es inválida",
				"description": "Ha habido un problema con la dirección introducida. Comprueba que no hayas escrito caracteres que no pueden ser usados en la URI"
			},
			"_requestFailed": {
				"title": "Solicitud fallida.",
				"description": "Ha fallado la comunicación con este servidor. Es posible que el servidor no funcione. Asegúrese también de que no ha introducido un URI no válido o inexistente."
			},
			"_responseInvalid": {
				"title": "La respuesta no es válida",
				"description": "Has podido comunicarte con este servidor, pero los datos obtenidos eran incorrectos. Si estás consultando contenidos remotos a través de un servidor de terceros, vuelve a realizar la consulta utilizando un URI que pueda obtenerse del servidor de origen."
			},
			"_noSuchObject": {
				"description": "No se ha encontrado el recurso solicitado, por favor, vuelve a comprobar el URI."
			}
		},
		"_captcha": {
			"verify": "Por favor verifica el CAPTCHA",
			"testSiteKeyMessage": "Puedes comprobar la vista previa introduciendo los valores de prueba para el sitio y las claves secretas.\nPara más detalles, consulta la página siguiente.\n",
			"_error": {
				"_requestFailed": {
					"title": "Ha fallado la solicitud del CAPTCHA",
					"text": "Por favor, ejecútalo después de un rato o comprueba los ajustes de nuevo."
				},
				"_verificationFailed": {
					"title": "Ha fallado la validación del CAPTCHA",
					"text": "Comprueba que los ajustes son los correctos."
				},
				"_unknown": {
					"title": "Error en el CAPTCHA.",
					"text": "Se ha producido un error inesperado."
				}
			}
		},
		"_bootErrors": {
			"title": "Fallo al cargar",
			"serverError": "Si el problema persiste después de esperar un momento y volver a cargar, póngase en contacto con el administrador del servidor con el siguiente ID de error.",
			"solution": "Lo siguiente puede resolver el problema.",
			"solution1": "Actualiza tu navegador web y el sistema operativo a la última versión",
			"solution2": "Desactiva el AdBlocker",
			"solution3": "Borra la memoria caché del navegador web ",
			"solution4": "(Navegador Tor) configura dom.webaudio.enabled a true",
			"otherOption": "Otras opciones",
			"otherOption1": "Borra la configuración y la memoria caché del cliente",
			"otherOption2": "Iniciar el cliente simple",
			"otherOption3": "Iniciar la herramienta de reparación",
			"otherOption4": "Iniciar Misskey en modo seguro"
		},
		"_search": {
			"searchScopeServer": "Especifica el servidor (Instancia)",
			"pleaseEnterServerHost": "Introduce la dirección del servidor/Instancia",
			"pleaseSelectUser": "Selecciona un usuario, por favor",
			"serverHostPlaceholder": "Ejemplo: misskey.example.com",
			"postFrom": "Publicado desde",
			"postTo": "Publicado el"
		},
		"_serverSetupWizard": {
			"installCompleted": "¡La instalación de Misskey se ha completado!",
			"firstCreateAccount": "Para comenzar, crea una cuenta de administrador",
			"accountCreated": "¡La cuenta de administrador se ha creado! ",
			"serverSetting": "Configuración del servidor",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "Este asistente te facilita una configuración óptima del servidor.",
			"settingsYouMakeHereCanBeChangedLater": "Los ajustes que han sido cambiados a través de este asistente pueden ser modificados más tarde.",
			"howWillYouUseMisskey": "¿Cómo vas a usar Misskey?",
			"_use": {
				"single": "Servidor para un único usuario.",
				"single_description": "Utilízalo como tu propio servidor dedicado.",
				"single_youCanCreateMultipleAccounts": "Se pueden crear múltiples cuentas según sea necesario, incluso cuando se opera como servidor unipersonal.",
				"group": "Servidor de grupo",
				"group_description": "Invita otros usuarios de  confianza y úsalo con más de una persona.\n",
				"open": "Servidor público",
				"open_description": "Permite a cualquiera registrarse"
			},
			"openServerAdvice": "Aceptar un número no determinado de usuarios comporta algunos riesgos. Se recomienda operar con un sistema de moderación fiable para hacer frente a los problemas.",
			"openServerAntiSpamAdvice": "Para evitar que su servidor se convierta en un trampolín para el spam, también debe prestar mucha atención a la seguridad habilitando funciones anti-bot como reCAPTCHA.",
			"howManyUsersDoYouExpect": "¿Cuántas personas esperas?",
			"_scale": {
				"small": "Menos de 100 (escala pequeña)",
				"medium": "Más de 100 y menos de 1000 (escala media)\n",
				"large": "Más de 1000(escala grande)"
			},
			"largeScaleServerAdvice": "Los grandes servidores pueden requerir conocimientos avanzados de infraestructura, como equilibrio de carga y replicación de bases de datos.",
			"doYouConnectToFediverse": "¿Quieres conectarte al Fediverso?",
			"doYouConnectToFediverse_description1": "Cuando se conecta a una red de servidores distribuidos (Fediverso), el contenido puede intercambiarse con otros servidores.",
			"doYouConnectToFediverse_description2": "Conectarse con el Fediverso también se conoce como \"federación\".",
			"youCanConfigureMoreFederationSettingsLater": "Los ajustes avanzados, como la especificación de servidores federados, pueden configurarse más adelante.",
			"remoteContentsCleaning": "Limpieza automática de los contenidos recibidos",
			"remoteContentsCleaning_description": "La federación puede dar lugar a un flujo continuo de contenido. Al habilitar la limpieza automática, se eliminará del servidor el contenido obsoleto y sin referencias para ahorrar espacio de almacenamiento.",
			"adminInfo": "Información del administrador",
			"adminInfo_description": "Establece la información del administrador para recibir consultas.",
			"adminInfo_mustBeFilled": "Esta información debe ser introducida en el caso de registros abiertos o la federación esté activada.",
			"followingSettingsAreRecommended": "Se recomienda los siguientes ajustes",
			"applyTheseSettings": "Aplicar estos ajustes",
			"skipSettings": "Omitir configuración",
			"settingsCompleted": "¡Configuración inicial del servidor completada!",
			"settingsCompleted_description": "Gracias por tu tiempo. Ahora que está todo listo puedes empezar a utilizar el servidor inmediatamente.",
			"settingsCompleted_description2": "La configuración avanzada del servidor pueden realizarse a través del \"Panel de control\".",
			"donationRequest": "Por favor Dona",
			"_donationRequest": {
				"text1": "Misskey es un software libre desarrollado por voluntarios.",
				"text2": "Agradeceríamos su apoyo para que podamos seguir desarrollando este software en el futuro.",
				"text3": "También hay beneficios especiales para los donantes"
			}
		},
		"_uploader": {
			"editImage": "Editar la imagen",
			"compressedToX": "Comprimir a {x}",
			"savedXPercent": "Guardando {x}%",
			"abortConfirm": "Algunos archivos no se han cargado, ¿deseas cancelar?",
			"doneConfirm": "Algunos archivos no se han cargado, ¿deseas continuar de todos modos?",
			"maxFileSizeIsX": "El tamaño máximo de archivo que se puede cargar es de {x}",
			"allowedTypes": "Tipos de archivos que se pueden cargar.",
			"tip": "El archivo aún no se ha cargado, por lo que este cuadro de diálogo te permite confirmar, renombrar, comprimir y recortar el archivo antes de cargarlo. Cuando esté listo, puedes iniciar la carga pulsando el botón \"Cargar\"."
		},
		"_clientPerformanceIssueTip": {
			"title": "Si crees que el consumo de batería es demasiado alto",
			"makeSureDisabledAdBlocker": "Por favor, desactiva el bloqueador de publicidad.",
			"makeSureDisabledAdBlocker_description": "Los bloqueadores de anuncios pueden afectar al rendimiento. Asegúrate de que no están activados en tu sistema o en las funciones/extensiones de tu navegador.",
			"makeSureDisabledCustomCss": "Desactiva el CSS personalizado",
			"makeSureDisabledCustomCss_description": "Anular estilos puede afectar al rendimiento. Asegúrate de que el CSS personalizado o las extensiones que sobrescriben estilos no están activados.",
			"makeSureDisabledAddons": "Desactiva las extensiones ",
			"makeSureDisabledAddons_description": "Algunas extensiones pueden interferir con el comportamiento del cliente y afectar al rendimiento. Por favor, deshabilita las extensiones de tu navegador y comprueba si esto mejora la situación."
		},
		"_clip": {
			"tip": "Clip es una función que permite organizar varias notas."
		},
		"_userLists": {
			"tip": "Puedes crear listas que incluyan a cualquier usuario. Las listas creadas se pueden visualizar en forma de cronología."
		},
		"watermark": "Marca de Agua",
		"defaultPreset": "Por defecto",
		"_watermarkEditor": {
			"tip": "Se puede añadir a la imagen una marca de agua, como información crediticia.",
			"quitWithoutSaveConfirm": "¿Descartar cambios no guardados?",
			"driveFileTypeWarn": "Este archivo es incompatible",
			"driveFileTypeWarnDescription": "Elegir una imagen",
			"title": "Editar la marca de agua",
			"cover": "Cubrir todo",
			"repeat": "Repetir",
			"preserveBoundingRect": "Ajuste para evitar que se desborde al rotar.",
			"opacity": "Opacidad",
			"scale": "Tamaño",
			"text": "Texto",
			"qr": "Código QR",
			"position": "Posición",
			"margin": "Margen",
			"type": "Tipo",
			"image": "Imágenes",
			"advanced": "Avanzado",
			"angle": "Ángulo",
			"stripe": "Rayas",
			"stripeWidth": "Anchura de línea",
			"stripeFrequency": "Número de líneas.",
			"polkadot": "Patrón de Lunares",
			"checker": "Patrón de Damas / Tablero de Ajedrez",
			"polkadotMainDotOpacity": "Opacidad del círculo principal",
			"polkadotMainDotRadius": "Tamaño del círculo principal.",
			"polkadotSubDotOpacity": "Opacidad del círculo secundario",
			"polkadotSubDotRadius": "Tamaño del círculo secundario.",
			"polkadotSubDotDivisions": "Número de subpuntos.",
			"leaveBlankToAccountUrl": "Si dejas este campo en blanco, se utilizará la URL de tu cuenta.",
			"failedToLoadImage": "Error al cargar la imagen"
		},
		"_imageEffector": {
			"title": "Efecto",
			"addEffect": "Añadir Efecto",
			"discardChangesConfirm": "¿Ignorar cambios y salir?",
			"failedToLoadImage": "Error al cargar la imagen",
			"_fxs": {
				"chromaticAberration": "Aberración Cromática",
				"glitch": "Glitch",
				"mirror": "Espejo",
				"invert": "Invertir colores",
				"grayscale": "Blanco y negro",
				"blur": "Difuminar",
				"pixelate": "Pixelar",
				"vignette": "Viñeta",
				"bloom": "Resplandor",
				"colorAdjust": "Corrección de Color",
				"colorClamp": "Ajuste de Tono",
				"colorClampAdvanced": "Ajuste de Tono avanzado",
				"distort": "Distorsión",
				"threshold": "Binarización",
				"zoomLines": "Líneas de Impacto",
				"stripe": "Rayas",
				"polkadot": "Patrón de Lunares",
				"checker": "Patrón de Damas / Tablero de Ajedrez",
				"blockNoise": "Ruido de Bloque",
				"tearing": "Rasgado de Imagen (Tearing)",
				"fill": "Relleno de color"
			},
			"_fxProps": {
				"angle": "Ángulo",
				"scale": "Tamaño",
				"size": "Tamaño",
				"radius": "Radio",
				"samples": "Tamaño de muestra",
				"offset": "Posición",
				"color": "Color",
				"opacity": "Opacidad",
				"additiveBlend": "Síntesis aditiva",
				"normalize": "Normalización",
				"amount": "Cantidad",
				"lightness": "Brillo",
				"contrast": "Contraste",
				"hue": "Tonalidad",
				"brightness": "Luminancia",
				"saturation": "Saturación",
				"max": "Valor máximo",
				"min": "Valor mínimo",
				"direction": "Dirección",
				"phase": "Fase",
				"frequency": "Frecuencia",
				"strength": "Intensidad",
				"glitchChannelShift": "Desfase",
				"seed": "Valor de la semilla",
				"redComponent": "Canal Rojo",
				"greenComponent": "Canal Verde",
				"blueComponent": "Canal Azul",
				"threshold": "Umbral",
				"centerX": "Centrar X",
				"centerY": "Centrar Y",
				"density": "Densidad",
				"zoomLinesOutlineThickness": "Grosor del borde",
				"zoomLinesMaskSize": "Diámetro del centro",
				"circle": "Círculo"
			}
		},
		"drafts": "Borrador",
		"_drafts": {
			"select": "Seleccionar borradores",
			"cannotCreateDraftAnymore": "Se ha superado el número de borradores que se pueden crear.",
			"cannotCreateDraft": "No se pueden crear borradores con este contenido.",
			"delete": "Eliminar borrador",
			"deleteAreYouSure": "¿Quieres borrar el borrador?",
			"noDrafts": "No hay borradores disponibles.",
			"replyTo": "Responder a {user}",
			"quoteOf": "Citar las notas de {user}",
			"postTo": "Destino a {channel}",
			"saveToDraft": "Guardar como borrador",
			"restoreFromDraft": "Restaurar desde los borradores",
			"restore": "Restaurar",
			"listDrafts": "Listar los borradores",
			"schedule": "Programar Nota",
			"listScheduledNotes": "Lista de notas programadas",
			"cancelSchedule": "Cancelar programación"
		},
		"qr": "Código QR",
		"_qr": {
			"showTabTitle": "Apariencia",
			"readTabTitle": "Escanear",
			"shareTitle": "{name} {acct}",
			"shareText": "¡Sígueme en el Fediverso!",
			"chooseCamera": "Seleccione cámara",
			"cannotToggleFlash": "No se puede activar el flash",
			"turnOnFlash": "Encender el flash",
			"turnOffFlash": "Apagar el flash",
			"startQr": "Reiniciar el lector de códigos QR",
			"stopQr": "Detener el lector de códigos QR",
			"noQrCodeFound": "No se encontró el código QR",
			"scanFile": "Escanear imagen desde un dispositivo",
			"raw": "Texto",
			"mfm": "MFM"
		},
		"sendPushNotificationReadMessageCaption": "Esto puede aumentar el consumo de batería del dispositivo."
	},
	"id-ID": {
		"reset": "Reset",
		"initialPasswordForSetup": "Kata sandi untuk konfigurasi awal",
		"initialPasswordIsIncorrect": "Kata sandi untuk konfigurasi awal salah.",
		"initialPasswordForSetupDescription": "Jika Anda memasang Misskey sendiri, gunakan kata sandi yang Anda masukkan di berkas konfigurasi.\nJika Anda menggunakan layanan hosting Misskey, gunakan kata sandi yang diberikan.\nJika Anda belum mengatur kata sandi, biarkan kosong dan lanjutkan.",
		"copyRemoteLink": "Salin tautan renote",
		"cancelFollowRequestConfirm": "Apa anda yakin ingin membatalkan permintaan mengikuti ke {name}?",
		"rejectFollowRequestConfirm": "Apa anda yakin ingin menolak permintaan mengikuti dari {name}?",
		"selectClip": "Pilih klip",
		"mediaSilenceThisInstance": "Senyapkan media dari peladen ini",
		"softwareName": "Nama Perangkat Lunak",
		"mediaSilencedInstances": "Peladen dengan media yang disenyapkan",
		"mediaSilencedInstancesDescription": "Masukkan nama host dari peladen yang ingin medianya dibisukan, dipisah dengan baris baru. Semua akun yang terdaftar di dalam peladen yang disebut akan dianggap sebagai akun sensitif, dan tidak dapat menggunakan emoji kustom. Ini tidak akan mempengaruhi peladen terblokir.",
		"federationAllowedHostsDescription": "Cantumkan nama domain (hostname) peladen yang ingin anda perbolehkan untuk terdesentralisasi, dipisah dengan jeda baris.",
		"preprocessing": "Sedang mempersiapkan...",
		"uploadNFiles": "Unggah berkas {n}",
		"readAllChatMessages": "Tandai semua pesan menjadi terbaca",
		"startChat": "Kirim pesan",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "\"{x}\" sedang dinyalakan. Apa anda ingin untuk menghentikan sinkronisasi dan mengganti mode secara manual?",
		"unselectFolder": "Membatalkan seleksi folder",
		"dropHereToUpload": "Lepas berkas di sini untuk diunggah",
		"uploadFolderDeletionConfirm": "Folder ini ditujukan sebagai destinasi unggahan bawaan. Apabila dihapus, folder yang ditujukan akan dihapus dan berkas akan diunggah ke direktori root.",
		"excludeNotesInSensitiveChannel": "Kecualikan note dari kanal sensitif",
		"moderationNoteDescription": "Anda dapat mengisi note yang hanya akan dibagikan diantara moderator.",
		"signinOrContinueOnRemote": "Untuk melanjutkan, anda perlu berpindah peladen atau mendaftar / masuk ke peladen ini.",
		"drawer": "Drawer",
		"popup": "Pemunculan",
		"showMediaListByGridInWideArea": "Tampilkan daftar media berupa kisi-kisi ketika lebar tampilan menjadi luas",
		"newNote": "Note baru",
		"notificationSoundSettings": "Pengaturan suara notifikasi",
		"renoteDetails": "Rincian renote",
		"uiInspector": "Inspektor UI",
		"uiInspectorDescription": "Anda dapat melihat peladen komponen UI di memori. Komponen UI akan dibuat oleh fungsi UI:C.",
		"unsetMfa": "Cabut autentikasi dua faktor",
		"unsetMfaConfirm": "Ingin mencabut autentikasi dua faktor? ",
		"wordMuteDescription": "Minimalkan note yang mengandung kata atau frasa yang dicantumkan. Note yang terminimkan dapat ditampilkan setelah note tersebut diklik.",
		"showMutedWord": "Tampilkan kata yang dibisukan",
		"hardWordMuteDescription": "Sembunyikan note yang mengandung kata atau frasa yang dicantumkan. Berbeda dengan pembisuan kata, note tersebut akan disembunyikan sepenuhnya dari tampilan.",
		"userSaysSomethingAbout": "{name} menyebutkan sesuatu tentang \"{word}\"",
		"copiedToClipboard": "Disalin ke papan klip",
		"removeFromAntenna": "Hapus dari antena ini",
		"removeNoteFromAntennaConfirm": "Apa anda yakin ingin menghapus note dari {name} ini?",
		"disableShowingAnimatedImages_caption": "Jika gambar bergerak tidak terputar bahkan setelah pengaturan ini dinonaktifkan, bisa jadi ini karena pengaturan aksesibilitas dari peramban atau Sistem Operasi, pengaturan hemat daya, atau hal-hal terkait lainnya.",
		"needToRestartServerToApply": "Perlu memulai ulang Misskey untuk memunculkan pengubahan.",
		"noInquiryUrlWarning": "URL kontak belum diatur",
		"incorrectTotp": "Password sekali pakai salah dimasukkan atau sudah kadaluarsa.",
		"logoutWillClearClientData": "Pengaturan klien di browser akan terhapus jika anda keluar dari sesi. Untuk mengembalikan pengaturan saat masuk kembali, anda perlu mengaktifkan pencadangan otomatis di pengaturan anda.",
		"cannotUploadBecauseUnallowedFileType": "Tidak dapat mengunggah karena tipe berkas yang tidak diijinkan.",
		"cannotUploadBecauseNoSuchFolder": "Folder tujuan unggahan tidak dapat ditemukan. Mohon cek pengaturan folder tujuan unggahan bawaan.",
		"pleaseAllowPushNotification": "Mohon nyalakan notifikasi push di peramban anda",
		"browserPushNotificationDisabled": "Gagal mendapatkan ijin untuk mengirim notifikasi",
		"browserPushNotificationDisabledDescription": "Anda tidak memiliki ijin untuk mengirim notifikasi dari {serverName}. Mohon ijinkan notifikasi di pengaturan peramban anda dan coba lagi.",
		"cannotPreview": "Tidak dapat dipratinjau",
		"custom": "Penyesuaian",
		"collapseRenotesDescription": "Tutup note yang sudah kamu beri reaksi atau direnote sebelumnya.",
		"usersSearchNotAvailable": "Pencarian pengguna tidak tersedia.",
		"enableStatsForFederatedInstances": "Terima informasi peladen luar",
		"unarchive": "Batalkan pengarsipan",
		"lookupConfirm": "Cari?",
		"specifyHost": "Tentukan host",
		"showRoleBadgesOfRemoteUsers": "Tampilkan lencana peran untuk pengguna jarak jauh",
		"notifyUsers": "Pengguna dengan notifikasi pos yang dinyalakan",
		"emailVerificationFailedError": "Ada masalah saat memverifikasi alamat surel anda. Tautannya mungkin sudah kadaluarsa.",
		"cannotSelectSensitiveMedia": "Kamu tidak dapat memilih media sensitif.",
		"confirmWhenRevealingSensitiveMedia": "Konfirmasi saat membuka media sensitif",
		"sensitiveMediaRevealConfirm": "Media sensitif. Apakah ingin melihat?",
		"genEmbedCode": "Buat kode sematan",
		"discard": "Buang",
		"signinWithPasskey": "Masuk dengan kunci sandi",
		"unknownWebAuthnKey": "Kunci sandi tidak terdaftar.",
		"passkeyVerificationFailed": "Verifikasi kunci sandi gagal.",
		"passkeyVerificationSucceededButPasswordlessLoginDisabled": "Verifikasi kunci sandi berhasil, namun pemasukan tanpa sandi dinonaktifkan.",
		"messageToFollower": "Pesan kepada pengikut",
		"target": "Target",
		"testCaptchaWarning": "Fitur ini untuk menguji CAPTCHA. <strong>Jangan dipakai di lingkungan produksi.</strong>",
		"prohibitedWordsForNameOfUserDescription": "Jika nama pengguna memuat kata dalam daftar ini, perubahan nama ditolak. Moderator tidak terkena pembatasan ini. Nama pengguna (username) juga diperiksa dalam huruf kecil.",
		"yourNameContainsProhibitedWords": "Nama yang ingin dipakai memuat kata terlarang",
		"yourNameContainsProhibitedWordsDescription": "Jika anda ingin menggunakan nama ini, mohon hubungi admin peladen.",
		"thisContentsAreMarkedAsSigninRequiredByAuthor": "Penulis mengatur konten ini hanya bisa dilihat setelah masuk",
		"lockdown": "Kuncitara",
		"pleaseSelectAccount": "Pilih akun",
		"availableRoles": "Peran tersedia",
		"acknowledgeNotesAndEnable": "Aktifkan setelah memahami catatan penting.",
		"federationSpecified": "Peladen ini dioperasikan dalam federasi daftar putih. Interaksi dengan peladen selain yang telah dikelola oleh admin tidak diperbolehkan.",
		"federationDisabled": "Federasi dimatikan di peladen ini. Anda tidak dapat berinteraksi dengan pengguna di peladen lain.",
		"draft": "Draf",
		"draftsAndScheduledNotes": "Draf dan note terjadwal",
		"confirmOnReact": "Konfirmasi saat memberi reaksi",
		"reactAreYouSure": "Apakah kamu ingin menambahkan reaksi \" {emoji}\" ？",
		"markAsSensitiveConfirm": "Apakah kamu ingin mengatur media ini menjadi sensitif?",
		"unmarkAsSensitiveConfirm": "Apakah kamu ingin menghapus penunjukan sensitif untuk media ini?",
		"preferences": "Preferensi",
		"accessibility": "Aksesibilitas",
		"preferencesProfile": "Pengaturan profil",
		"copyPreferenceId": "Salin ID Preferensi",
		"resetToDefaultValue": "Atur ulang ke pengaturan bawaan",
		"overrideByAccount": "Ganti dengan yang ada di akun",
		"untitled": "Tanpa judul",
		"noName": "Tidak ada nama",
		"skip": "Lewati",
		"restore": "Kembalikan",
		"syncBetweenDevices": "Selaraskan antar perangkat",
		"preferenceSyncConflictTitle": "Nilai yang diatur sudah ada di dalam peladen.",
		"preferenceSyncConflictText": "Pengaturan penyelarasan yang diaktifkan akan menyimpan data ke peladen. Akan tetapi, terdapat data yang sudah tersedia pada peladen. Mohon pilih data yang ingin kamu timpa.",
		"preferenceSyncConflictChoiceMerge": "Gabungkan",
		"preferenceSyncConflictChoiceServer": "Data yang diatur pada peladen",
		"preferenceSyncConflictChoiceDevice": "Data yang diatur pada perangkat",
		"preferenceSyncConflictChoiceCancel": "Batalkan pengaktifan penyelarasan",
		"paste": "Tempel",
		"emojiPalette": "Palet emoji",
		"textCount": "Jumlah karakter",
		"chat": "Obrolan",
		"directMessage": "Obrolan pengguna",
		"directMessage_short": "Pesan",
		"compress": "Kompres",
		"right": "Kanan",
		"bottom": "Bawah",
		"top": "Atas",
		"embed": "Sematkan",
		"readonly": "Baca saja",
		"goToDeck": "Kembali ke Dek",
		"federationJobs": "Tugas Federasi",
		"driveAboutTip": "Dalam Drive, daftar berkas yang telah anda unggah sebelumnya akan ditampilkan. <br>\nAnda dapat menggunakan kembali berkas-berkas tersebut dalam lampiran note, atau mengunggah berkas sekarang untuk dipublikasikan nanti. <br>\n<b>Harap berhati-hati ketika menghapus berkas, karena berkas tersebut akan tidak bisa diakses di semua tempat yang menggunakan berkas tersebut (seperti note, halaman, avatar, banner, dll.)</b><br>\nAnda juga dapat membuat folder untuk menata berkas-berkas anda.",
		"scrollToClose": "Gulir untuk menutup",
		"advice": "Saran",
		"realtimeMode": "Mode Real-time",
		"turnItOn": "Nyalakan",
		"turnItOff": "Matikan",
		"emojiMute": "Bisukan emoji",
		"emojiUnmute": "Batal bisukan emoji",
		"muteX": "Bisukan {x}",
		"unmuteX": "Batal bisukan {x}",
		"abort": "Batalkan",
		"tip": "Tips & Trik",
		"redisplayAllTips": "Tampilkan semua \"Tips & Trik\" kembali",
		"hideAllTips": "Sembunyikan semua \"Tips & Trik\"",
		"defaultImageCompressionLevel": "Tingkat kompresi gambar bawaan",
		"defaultImageCompressionLevel_description": "Level yang rendah akan menjaga kualitas gambar namun memperbesar ukuran berkas.<br>Level yang tinggi akan mengurangi ukuran berkas, namun mengurangi kualitas gambar.",
		"defaultCompressionLevel": "Tingkat kompresi bawaan",
		"defaultCompressionLevel_description": "Kompresi yang rendah akan menjaga kualitas namun memperbesar ukuran berkas. Kompresi yang tinggi akan mengurangi ukuran berkas namun mengurangi kualitas.",
		"inMinutes": "menit",
		"inDays": "hari",
		"safeModeEnabled": "Mode aman dinyalakan",
		"pluginsAreDisabledBecauseSafeMode": "Semua plugin dimatikan karena mode aman dinyalakan.",
		"customCssIsDisabledBecauseSafeMode": "CSS ubah suai tidak dapat diterapkan karena mode aman dinyalakan.",
		"themeIsDefaultBecauseSafeMode": "Saat mode aman dinyalakan, tema bawaan akan digunakan. Menonaktifkan mode aman akan membalikkan perubahan ini.",
		"thankYouForTestingBeta": "Terima kasih telah membantu kami untuk menguji versi beta!",
		"createUserSpecifiedNote": "Buat note langsung",
		"schedulePost": "Jadwalkan note",
		"scheduleToPostOnX": "Dijadwalkan untuk note pada {x}",
		"scheduledToPostOnX": "Note dijadwalkan untuk {x}",
		"widgets": "Widget",
		"presets": "Prasetel",
		"previewingThemeRestore": "Kembalikan",
		"_imageEditing": {
			"_vars": {
				"caption": "Keterangan berkas",
				"filename": "Nama berkas",
				"filename_without_ext": "Nama berkas tanpa ekstensi"
			}
		},
		"_imageFrameEditor": {
			"header": "Header",
			"withQrCode": "QR Code",
			"backgroundColor": "Warna latar belakang",
			"font": "Font",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans-serif"
		},
		"_compression": {
			"_quality": {
				"low": "Kualitas rendah"
			},
			"_size": {
				"large": "Ukuran besar",
				"medium": "Ukuran sedang",
				"small": "Ukuran kecil"
			}
		},
		"_order": {
			"newest": "Paling terbaru",
			"oldest": "Paling terlama"
		},
		"_chat": {
			"messages": "Pesan",
			"noMessagesYet": "Belum ada pesan",
			"newMessage": "Pesan baru",
			"individualChat": "Obrolan pribadi",
			"individualChat_description": "Lakukan obrolan pribadi dengan orang lain.",
			"roomChat": "Obrolan grup",
			"roomChat_description": "Obrolan grup dapat menampung banyak orang.\nKamu juga dapat mengundang orang yang tidak mengijinkan obrolan pribadi apabila mereka menerima undangan.",
			"createRoom": "Buat grup",
			"inviteUserToChat": "Undang pengguna untuk memulai obrolan",
			"yourRooms": "Grup yang dibuat",
			"joiningRooms": "Grup yang tergabung",
			"noInvitations": "Tidak ada undangan",
			"history": "Riwayat obrolan",
			"noRooms": "Tidak ada grup",
			"inviteUser": "Undang pengguna",
			"sentInvitations": "Undangan yang terkirim",
			"join": "Gabung",
			"ignore": "Abaikan",
			"leave": "Keluar dari grup",
			"searchMessages": "Cari pesan",
			"newline": "Baris baru",
			"muteThisRoom": "Bisukan grup",
			"deleteRoom": "Hapus grup",
			"chatNotAvailableForThisAccountOrServer": "Obrolan tidak dinyalakan pada server ini atau untuk akun ini.",
			"chatIsReadOnlyForThisAccountOrServer": "Obrolan hanya dapat baca saja pada server atau akun ini. Kamu tidak dapat menulis pesan baru, membuat ataupun bergabung pada obrolan grup.",
			"chatNotAvailableInOtherAccount": "Fungsi obrolan dimatikan untuk akun yang dituju.",
			"cannotChatWithTheUser": "Tidak dapat memulai obrolan dengan pengguna ini",
			"cannotChatWithTheUser_description": "Obrolan tidak tersedia atau pihak yang dituju tidak menyalakan fitur obrolan.",
			"youAreNotAMemberOfThisRoomButInvited": "Kamu bukan partisipan pada grup ini, namun kamu menerima undangan. Mohon terima undangan tersebut untuk bergabung.",
			"doYouAcceptInvitation": "Apakah kamu menerima undangan ini?",
			"chatWithThisUser": "Obrolan pengguna",
			"thisUserAllowsChatOnlyFromFollowers": "Pengguna ini hanya menerima obrolan dari pengikut.",
			"thisUserAllowsChatOnlyFromFollowing": "Pengguna ini menerima obrolan hanya dari pengguna yang mereka ikuti.",
			"thisUserAllowsChatOnlyFromMutualFollowing": "Pengguna ini hanya menerima obrolan dari pengguna yang saling mengikuti.",
			"thisUserNotAllowedChatAnyone": "Pengguna ini tidak menerima obrolan dari siapapun.",
			"chatAllowedUsers": "Siapa yang kamu bolehkan untuk mengobrol?",
			"chatAllowedUsers_note": "Kamu dapat mengobrol dengan siapapun yang pernah kamu kirimi pesan obrolan, terlepas dari pengaturan ini.",
			"_chatAllowedUsers": {
				"everyone": "Semuanya",
				"followers": "Hanya pengikut",
				"following": "Hanya yang kamu ikuti",
				"mutual": "Hanya mutual",
				"none": "Tidak seorang pun"
			}
		},
		"_emojiPalette": {
			"palettes": "Palet",
			"enableSyncBetweenDevicesForPalettes": "Nyalakan penyelarasan palet antar perangkat",
			"paletteForMain": "Palet utama",
			"paletteForReaction": "Palet reaksi"
		},
		"_settings": {
			"driveBanner": "Anda dapat mengelola dan mengatur drive, melihat penggunaan, dan mengatur pengaturan unggahan berkas.",
			"pluginBanner": "Kamu dapat menambahkan fitur klien dengan plugin. Kamu dapat memasang, mengatur dan mengelola plugin masing-masing.",
			"notificationsBanner": "Anda dapat mengatur tipe dan rentang notifikasi dari peladen dan notifikasi push.",
			"api": "API",
			"contentsUpdateFrequency": "Frekuensi pembaruan konten"
		},
		"_preferencesProfile": {
			"profileName": "Nama profil",
			"profileNameDescription": "Tulis nama untuk mengidentifikasi perangkat ini.",
			"profileNameDescription2": "Contoh: \"PC Utama\", \"Smartphone\"",
			"manageProfiles": "Kelola Profil",
			"shareSameProfileBetweenDevicesIsNotRecommended": "Kami tidak menyarankan menggunakan profil yang sama diantara beberapa perangkat yang berbeda.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Jika terdapat pengaturan yang ingin anda sinkronkan diantara beberapa perangkat yang berbeda, nyalakan opsi \"Sinkronisasi pada perangkat yang berbeda\" satu per satu untuk setiap perangkat."
		},
		"_preferencesBackup": {
			"autoBackup": "Pencadangan otomatis",
			"restoreFromBackup": "Kembalikan dari pencadangan",
			"noBackupsFoundDescription": "Tidak ada pencadangan otomatis yang ditemukan, namun jika anda pernah membuat cadangan secara manual, anda bisa mengimpor dan mengembalikan pencadangan tersebut.",
			"selectBackupToRestore": "Pilih pencadangan untuk dikembalikan",
			"youNeedToNameYourProfileToEnableAutoBackup": "Nama profil harus dibuat untuk menyalakan cadangan otomatis."
		},
		"_followApproval": {
			"remoteDescription": "Umur dari akun ditentukan dari lamanya waktu sejak peladen mengenalinya pertama kali. Bukan dari tanggal dan jam ketika dibuat oleh peladen aslinya.",
			"useDefault": "Gunakan pengaturan bawaan (saat ini dinonaktifkan)",
			"custom": "Jangka waktu yang ditentukan",
			"period": "Umur akun yang dibutuhkan untuk disetujui",
			"unit": "Satuan",
			"invalidPeriod": "Jangka waktu tidak valid. Masukkan durasi 1 detik atau lebih, dalam rentang yang diperbolehkan."
		},
		"_accountSettings": {
			"requireSigninToViewContents": "Wajib masuk untuk melihat konten",
			"requireSigninToViewContentsDescription1": "Mewajibkan masuk untuk melihat semua note dan konten lainnya yang sudah kamu buat. Pengaturan ini akan berdampak mencegah crawler untuk mengumpulkan informasi dari akun kamu.",
			"requireSigninToViewContentsDescription2": "Konten tidak akan ditampilkan pada pratinjau URL (OGP), tersematkan di halaman web, atau pada peladen yang tidak mendukung kutipan note.",
			"requireSigninToViewContentsDescription3": "Pembatasan ini tidak berlaku pada konten terfederasi dari peladen remot lain.",
			"makeNotesFollowersOnlyBefore": "Buat note masa lampau ditampilkan hanya untuk pengikut.",
			"makeNotesFollowersOnlyBeforeDescription": "Ketika fitur ini diaktifkan, hanya pengikut yang dapat melihat note sebelum tanggal dan waktu yang ditentukan atau telah terlihat untuk waktu tertentu. Setelah dinonaktifkan, status publikasi note juga akan dikembalikan seperti semula.",
			"makeNotesHiddenBefore": "Buat note masa lampau privat.",
			"makeNotesHiddenBeforeDescription": "Saat fitur ini diaktifkan, note sebelum tanggal dan waktu tertentu hanya akan terlihat oleh anda. Setelah dinonaktifkan, status publikasi note juga akan dikembalikan seperti semula.",
			"mayNotEffectForFederatedNotes": "Note yang terfederasi pada peladen remote tidak akan berdampak.",
			"mayNotEffectSomeSituations": "Batasan ini disederhanakan. Kemungkinan tidak berlaku pada situasi tertentu, seperti ketika melihat dari peladen remot atau disaat moderasi.",
			"notesHavePassedSpecifiedPeriod": "Note setelah waktu yang ditentukan",
			"notesOlderThanSpecifiedDateAndTime": "Note sebelum waktu yang ditentukan"
		},
		"_abuseUserReport": {
			"forward": "Teruskan",
			"forwardDescription": "Teruskan laporan ke peladen remot sebagai akun anonim sistem.",
			"resolve": "Selesai",
			"resolveTutorial": "Jika laporan konten adalah benar/sah, pilih \"Terima\" untuk menandainya sebagai terselesaikan.\nJika laporan konten adalah tidak benar, pilih \"Tolak\" untuk mengabaikannya."
		},
		"_delivery": {
			"_type": {
				"softwareSuspended": "Tertangguhkan karena perangkat lunak ini tidak lagi didistribusikan ke"
			}
		},
		"_announcement": {
			"autoArchiveAt": "Tanggal untuk pengarsipan otomatis",
			"autoArchiveAtDescription": "Pengumuman ini akan otomatis diarsipkan setelah waktu yang telah ditentukan. Jika dikosongkan, maka tidak akan diarsipkan otomatis.",
			"autoArchiveAtMustBeInFuture": "Tanggal harus diatur pada titik waktu yang akan datang."
		},
		"_serverSettings": {
			"reactionsBufferingDescription": "Ketika diaktifkan, performa saat membuat reaksi akan meningkat drastis, mengurangi beban database. Namun, penggunaan memori Redis akan meningkat.",
			"remoteNotesCleaning": "Pembersihan note remote otomatis",
			"remoteNotesCleaning_description": "Ketika diaktifkan, note yang tidak terpakai dan kadaluarsa dari instansi luar akan dibersihkan secara berkala untuk mencegah membengkaknya database.",
			"remoteNotesCleaningMaxProcessingDuration": "Waktu maksimum proses pembersihan",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Hari minimum untuk mempertahankan note",
			"inquiryUrl": "URL Narahubung",
			"inquiryUrlDescription": "Cantumkan URL untuk menghubungi pengelola peladen atau laman web berisikan informasi kontak.",
			"openRegistration": "Buat pendaftaran akun terbuka",
			"openRegistrationWarning": "Membuka pendaftaran adalah hal yang beresiko. Sangat disarankan untuk memiliki sistem yang sudah ada untuk memantau peladen secara terus menerus dan dapat merespon segera apabila terdapat masalah sebelum menyalakan pengaturan ini.",
			"thisSettingWillAutomaticallyOffWhenModeratorsInactive": "Jika tidak ada aktivitas moderator tedeteksi selama beberapa waktu, pengaturan ini akan secara otomatis dinonaktifkan untuk mencegah spam.",
			"deliverSuspendedSoftware": "Software yang ditangguhkan",
			"deliverSuspendedSoftwareDescription": "Kamu dapat menentukan berbagai nama dan versi dari perangkat lunak peladen untuk menghentikan pengiriman karena kerentanan ataupun alasan lain. Informasi versi ini disediakan oleh peladen dan tidak dijamin keandalannya. Spesifikasi rentang semver dapat digunakan untuk menentukan versi, namun menentukan >=2024.3.1 tidak akan mencakup versi kustom seperti 2024.3.1-custom.0, maka disarankan untuk menggunakan spesifikasi prerelease seperti >=2024.3.1-0",
			"singleUserMode": "Mode pengguna tunggal",
			"singleUserMode_description": "Jika kamu hanyalah pengguna satu-satunya pada peladen ini, menyalakan mode ini akan mengoptimalkan performa.",
			"signToActivityPubGet": "Tanda tangani permintaan GET ActivityPub",
			"signToActivityPubGet_description": "Pada umumnya, ini harus diaktifkan. Menonaktifkannya dapat mengatasi masalah terkait federasi, namun di sisi lain juga dapat menonaktifkan federasi ke beberapa peladen lainnya.",
			"proxyRemoteFiles": "Berkas proksi remote",
			"proxyRemoteFiles_description": "Ketika dinyalakan, peladen akan berperan sebagai proksi menyajikan berkas secara remote. Ini dapat berguna untuk membuat keluku gambar dan melindungi privasi pengguna.",
			"allowExternalApRedirect": "Bolehkan redirect untuk kueri via ActivityPub",
			"allowExternalApRedirect_description": "Bila dinyalakan, peladen lain dapat melakukan kueri konten pihak ketiga melalui peladen ini. Namun ini akan mengakibatkan pemalsuan konten.",
			"userGeneratedContentsVisibilityForVisitor": "Visibilitas konten yang dibuat pengguna untuk pengunjung",
			"userGeneratedContentsVisibilityForVisitor_description": "Pengaturan ini berguna untuk mencegah masalah yang disebabkan oleh konten tidak pantas tidak sengaja dipublikasi dari peladen remot yang tidak dimoderasi dengan baik melalui peladen kamu.",
			"restartServerSetupWizardConfirm_title": "Ulangi wisaya pengaturan peladen?",
			"restartServerSetupWizardConfirm_text": "Beberapa pengaturan saat ini akan diatur ulang.",
			"entrancePageStyle": "Gaya halaman masuk",
			"showTimelineForVisitor": "Tampilkan linimasa",
			"showActivitiesForVisitor": "Tampilkan aktivitas",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Semua menjadi publik",
				"localOnly": "Hanya konten lokal yang diterbitkan, konten remot tetap dirahasiakan.",
				"none": "Semua menjadi privat"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize": "Ukuran berkas maksimal yang dapat diunggah",
				"maxFileSize_caption": "Proksi terbalik, CDN, dan komponen antarmuka-depan bisa memiliki pengaturan tersendiri.",
				"maxFileSize_caption2": "Ukuran berkas maksimal di keseluruhan peladen adalah {max}. Untuk memperbolehkan unggahan berkas yang lebih besar dari ini, silahkan mengubah pengaturan ini di dalam berkas pengaturan Misskey.",
				"uploadableFileTypes": "Jenis berkas yang dapat diunggah",
				"noteDraftLimit": "Jumlah dari draf yang dapat dibuat dari sisi peladen"
			}
		},
		"_sfx": {
			"chatMessage": "Obrolan pengguna"
		},
		"_auth": {
			"alreadyAuthorized": "Aplikasi ini sudah memiliki ijin akses."
		},
		"_widgets": {
			"chat": "Obrolan pengguna"
		},
		"_widgetOptions": {
			"height": "Tinggi",
			"_button": {
				"colored": "Diwarnai"
			},
			"_clock": {
				"size": "Ukuran",
				"showLabel": "Tampilkan label"
			},
			"_jobQueue": {
				"sound": "Mainkan suara"
			},
			"_rss": {
				"url": "URL umpan RSS",
				"refreshIntervalSec": "Interval pembaruan (dalam detik)",
				"maxEntries": "Jumlah maksimum item yang ditampilkan"
			},
			"_rssTicker": {
				"shuffle": "Acak urutan tampilan",
				"duration": "Kecepatan gulir spanduk (dalam detik)",
				"reverse": "Gulir ke arah berlawanan"
			},
			"_birthdayFollowings": {
				"period": "Durasi"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "Terdapat berkas yang masih belum diunggah, apakah kamu ingin membuangnya dan menutup form ini?",
			"uploaderTip": "Berkas belum selesai diunggah. Dari menu berkas, kamu dapat mengubah nama, memotong gambar, memberi tanda air, dan mengompres berkas. Berkas akan diunggah otomatis ketika kamu menerbitkan note.",
			"showHowToUse": "Tampilkan cara untuk menggunakan form ini",
			"_howToUse": {
				"content_title": "Isi",
				"content_description": "Masukkan isi yang ingin kamu posting di sini.",
				"toolbar_title": "Bilah alat",
				"toolbar_description": "Kamu dapat melampirkan berkas atau angket, menambahkan anotasi atau tagar, serta menambahkan emoji atau sebutan.",
				"account_title": "Menu akun",
				"account_description": "Anda dapat berpindah antar akun untuk mengunggah note, melihat daftar draf dan note terjadwal yang tersimpan di akun anda.",
				"visibility_title": "Visibilitas",
				"visibility_description": "Kamu dapat mengatur visibilitas dari note kamu.",
				"menu_title": "Menu",
				"menu_description": "Anda dapat menyimpan konten saat ini ke dalam draf, menjadwalkan note, mengatur reaksi, dan melakukan aksi lainnya.",
				"submit_title": "Tombol posting",
				"submit_description": "Terbitkan note kamu dengan menekan tombol ini. Kamu juga dapat menerbitkannya menggunakan Ctrl + Enter / Cmd + Enter."
			}
		},
		"_notification": {
			"scheduledNotePosted": "Note terjadwal sudah diunggah",
			"scheduledNotePostFailed": "Gagal mengunggah note terjadwal",
			"chatRoomInvitationReceived": "Kamu telah diundang ke dalam ruang chat",
			"exportOfXCompleted": "Berhasil mengekspor {x}",
			"login": "Seseorang telah masuk",
			"createToken": "Token akses berhasil dibuat",
			"createTokenDescription": "Jika anda tidak tahu apa-apa, hapus token akses melalui \"{text}\".",
			"_types": {
				"scheduledNotePosted": "Note terjadwal berhasil",
				"scheduledNotePostFailed": "Note terjadwal gagal",
				"chatRoomInvitationReceived": "Diundang ke dalam ruang chat",
				"exportCompleted": "Ekspor telah selesai",
				"createToken": "Buat token akses",
				"test": "Tes notifikasi"
			}
		},
		"_deck": {
			"newNoteNotificationSettings": "Pengaturan notifikasi untuk note baru",
			"_howToUse": {
				"settings_title": "Pengaturan UI"
			},
			"_columns": {
				"clip": "Klip",
				"chat": "Obrolan pengguna"
			}
		},
		"_abuseReport": {
			"_notificationRecipient": {
				"createRecipient": "Tambah penerima laporan"
			}
		},
		"_uploader": {
			"allowedTypes": "Jenis berkas yang dapat diunggah"
		},
		"_watermarkEditor": {
			"driveFileTypeWarn": "Berkas ini tidak didukung",
			"opacity": "Opasitas",
			"scale": "Ukuran",
			"text": "Teks",
			"position": "Posisi",
			"type": "Tipe",
			"image": "Gambar",
			"advanced": "Tingkat lanjut",
			"angle": "Sudut"
		},
		"_imageEffector": {
			"_fxProps": {
				"angle": "Sudut",
				"scale": "Ukuran",
				"size": "Ukuran",
				"offset": "Posisi",
				"color": "Warna",
				"opacity": "Opasitas",
				"lightness": "Menerangkan"
			}
		},
		"drafts": "Draf",
		"_drafts": {
			"select": "Pilih Draf",
			"cannotCreateDraftAnymore": "Telah melebihi jumlah draf yang dapat dibuat.",
			"cannotCreateDraft": "Anda tidak dapat membuat draf dengan konten ini.",
			"delete": "Hapus Draf",
			"deleteAreYouSure": "Hapus Draf?",
			"noDrafts": "Tidak ada draf",
			"replyTo": "Balas ke {user}",
			"quoteOf": "Mengutip note dari {user}",
			"postTo": "Mengunggah ke {channel}",
			"saveToDraft": "Simpan ke Draf",
			"restoreFromDraft": "Kembalikan dari Draf",
			"restore": "Kembalikan",
			"listDrafts": "Daftar Draf",
			"schedule": "Jadwalkan note",
			"listScheduledNotes": "Daftar note terjadwal",
			"cancelSchedule": "Batalkan penjadwalan"
		},
		"_qr": {
			"showTabTitle": "Tampilkan",
			"raw": "Teks"
		},
		"sendPushNotificationReadMessageCaption": "Ini mungkin dapat menambah pemakaian baterai pada perangkat kamu."
	},
	"it-IT": {
		"cancelFollowRequestConfirm": "Vuoi annullare la tua richiesta di follow inviata a {name}?",
		"rejectFollowRequestConfirm": "Vuoi rifiutare la richiesta di follow ricevuta da {name}?",
		"selectClip": "Seleziona Clip",
		"softwareName": "Nome del software",
		"preprocessing": "In preparazione",
		"uploadNFiles": "Caricare {n} file singolarmente",
		"readAllChatMessages": "Segna tutti i messaggi come già letti",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "({x}) è attiva. Vuoi disattivare la sincronizzazione e passare alla modalità manuale?",
		"unselectFolder": "Deseleziona la cartella",
		"dropHereToUpload": "Trascina qui il tuo file per caricarlo",
		"uploadFolderDeletionConfirm": "Questa cartella è scelta come destinazione predefinita per i caricamenti. Eliminandola, la destinazione predefinita scompare e i file vengono caricati alla radice.",
		"showMediaListByGridInWideArea": "Quando la larghezza dello schermo è ampia, mostra i media affiancati",
		"newNote": "Nuove Note",
		"notificationSoundSettings": "Preferenze di notifica",
		"unsetMfa": "Disattivare 2FA/MFA",
		"unsetMfaConfirm": "Vuoi davvero disattivare l'autenticazione a due fattori?",
		"removeFromAntenna": "Elimina da questa Antenna",
		"removeNoteFromAntennaConfirm": "Vuoi davvero eliminare la Nota di {name} ?",
		"disableShowingAnimatedImages_caption": "L'attivazione delle animazioni immagini potrebbe interferire sull'accessibilità e sul risparmio energetico nel dispositivo.",
		"needToRestartServerToApply": "Per attivare le modifiche, occorre riavviare il server.",
		"cannotUploadBecauseUnallowedFileType": "Impossibile caricare a causa di un tipo file non autorizzato.",
		"cannotUploadBecauseNoSuchFolder": "Impossibile trovare la cartella predefinita per i caricamenti. Controllare le impostazioni.",
		"pleaseAllowPushNotification": "Per favore, acconsenti alla ricezione di notifiche nel browser",
		"browserPushNotificationDisabled": "Non è stato possibile ottenere il consenso alla ricezione di notifche",
		"browserPushNotificationDisabledDescription": "Non hai concesso a {serverName} di spedire notifiche. Per favore, acconsenti alla ricezione nelle impostazioni del browser e riprova.",
		"cannotPreview": "Anteprima non disponibile",
		"custom": "Personalizzato",
		"usersSearchNotAvailable": "La ricerca profili non è disponibile.",
		"showRoleBadgesOfRemoteUsers": "Visualizza i badge per i ruoli concessi ai profili remoti",
		"notifyUsers": "Persone che hanno attivato le notifiche di pubblicazione",
		"sourceCodeIsNotYetProvided": "",
		"emailVerificationFailedError": "La verifica dell'indirizzo e-mail non è andata a buon fine. Il link potrebbe essere scaduto.",
		"cannotSelectSensitiveMedia": "Impossibile selezionare il media esplicito",
		"cannotSelectSensitiveMediaDescription": "Se si ottiene questo errore senza aver contrassegnato il contenuto come sensibile, il file potrebbe essere stato automaticamente classificato come tale.\nConsiderando il regolamento del server, valutare se rimuovere l'attributo \"contenuto esplicito\" e riprovare.",
		"draft": "Bozza",
		"draftsAndScheduledNotes": "Bozze e Note pianificate",
		"preferenceSyncConflictChoiceMerge": "Integra",
		"directMessage": "Chattare insieme",
		"directMessage_short": "Messaggio",
		"federationJobs": "Coda di federazione",
		"driveAboutTip": "Il Drive mostra l'elenco di file caricati in passato. Puoi organizzarli in cartelle, riusarli allegandoli ad altre note, o caricarli in anticipo e poi pubblicarli in un secondo momento. Tieni presente che se elimini un file, non sarà più visibile in nessuno degli oggetti a cui è allegato (Note, pagine, avatar, banner, ecc.)",
		"scrollToClose": "Scorri per chiudere",
		"advice": "Consiglio",
		"realtimeMode": "Modalità in tempo reale",
		"turnItOn": "Attivare",
		"turnItOff": "Disattivare",
		"emojiMute": "Silenzia emoji",
		"emojiUnmute": "De silenzia emoji",
		"muteX": "Silenzia {x}",
		"unmuteX": "De silenzia {x}",
		"abort": "Annulla",
		"tip": "Suggerimento",
		"redisplayAllTips": "Mostra tutti i suggerimenti",
		"hideAllTips": "Nascondi tutti i suggerimenti",
		"defaultImageCompressionLevel": "Livello predefinito di compressione immagini",
		"defaultImageCompressionLevel_description": "La compressione diminuisce la qualità dell'immagine, poca compressione mantiene alta qualità delle immagini. Aumentandola, si riducono le dimensioni del file, a discapito della qualità dell'immagine.",
		"defaultCompressionLevel": "Compressione predefinita",
		"defaultCompressionLevel_description": "Diminuisci per mantenere la qualità aumentando le dimensioni del file.<br> Aumenta per ridurre le dimensioni del file e anche la qualità.",
		"inMinutes": "min",
		"inDays": "giorni",
		"safeModeEnabled": "La modalità sicura è attiva",
		"pluginsAreDisabledBecauseSafeMode": "Tutti i plugin sono disattivati, poiché la modalità sicura è attiva.",
		"customCssIsDisabledBecauseSafeMode": "Il CSS personalizzato non è stato applicato, poiché la modalità sicura è attiva.",
		"themeIsDefaultBecauseSafeMode": "Quando la modalità sicura è attiva, viene utilizzato il tema predefinito. Quando la modalità sicura viene disattivata, il tema torna a essere quello precedente.",
		"thankYouForTestingBeta": "Grazie per la tua collaborazione nella verifica delle versioni beta!",
		"createUserSpecifiedNote": "Messaggio diretto",
		"schedulePost": "Pianificare la pubblicazione",
		"scheduleToPostOnX": "Pianificare la pubblicazione {x}",
		"scheduledToPostOnX": "Pubblicazione pianificata {x}",
		"schedule": "Pianificare",
		"scheduled": "Pianificate",
		"widgets": "Riquadri",
		"deviceInfo": "Informazioni sul dispositivo",
		"deviceInfoDescription": "Se ci contatti per ricevere supporto tecnico, ti preghiamo di includere le seguenti informazioni per aiutarci a risolvere il tuo problema.",
		"youAreAdmin": "Sei un amministratore",
		"frame": "Cornice",
		"presets": "Preimpostato",
		"zeroPadding": "Al vivo",
		"nothingToConfigure": "Niente da configurare",
		"viewRenotedChannel": "Visualizza il canale del Rinota",
		"previewingTheme": "Anteprima del Tema",
		"previewingThemeRestore": "Ripristina",
		"accessToken": "Codice di accesso",
		"chooseEmojiPalette": "Scegli la tavolozza emoji",
		"addToEmojiPalette": "Aggiungi alla tavolozza emoji",
		"emojiPaletteAlreadyAddedConfirm": "Questa emoji è già inclusa in nella tavolozza. Vuoi davvero aggiungerla?",
		"append": "Accodare",
		"prepend": "Anteporre",
		"urlPreviewSensitiveList": "URL da impedire alla vista delle anteprime",
		"urlPreviewSensitiveListDescription": "Separando con uno spazio si indica E, separando con una linea si indica O. Circondando con barre / si indica una Espressione Regolare.\nLe URL che coincidono con le indicazioni non verranno visualizzate.",
		"pixelatedZoom": "Ingrandimento pixelato",
		"_imageEditing": {
			"_vars": {
				"caption": "Didascalia dell'immagine",
				"filename": "Nome dell'allegato",
				"filename_without_ext": "Nome file senza estensione",
				"year": "Anno di scatto",
				"month": "Mese dello scatto",
				"day": "Giorno dello scatto",
				"hour": "Ora dello scatto",
				"minute": "Minuto dello scatto",
				"second": "Secondi dello scatto",
				"camera_model": "Modello di fotocamera",
				"camera_lens_model": "Modello della lente",
				"camera_mm": "Lunghezza focale",
				"camera_mm_35": "Lunghezza focale (equivalente a 35 mm)",
				"camera_f": "Diaframma",
				"camera_s": "Velocità otturatore",
				"camera_iso": "Sensibilità ISO",
				"gps_lat": "Latitudine",
				"gps_long": "Longitudine"
			}
		},
		"_imageFrameEditor": {
			"title": "Modifica fotogramma",
			"tip": "Puoi decorare le immagini aggiungendo etichette con cornici e metadati.",
			"header": "Intestazione",
			"footer": "Piè di pagina",
			"borderThickness": "Larghezza del bordo",
			"labelThickness": "Spessore etichetta",
			"labelScale": "Dimensione etichetta",
			"centered": "Allinea al centro",
			"captionMain": "Didascalia (grande)",
			"captionSub": "Didascalia (piccola)",
			"availableVariables": "Variabili disponibili",
			"withQrCode": "QR Code",
			"backgroundColor": "Colore dello sfondo",
			"textColor": "Colore del testo",
			"font": "Tipo di carattere",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans serif",
			"quitWithoutSaveConfirm": "Uscire senza salvare?",
			"failedToLoadImage": "Impossibile caricare l'immagine"
		},
		"_compression": {
			"_quality": {
				"high": "Alta qualità",
				"medium": "Media qualità",
				"low": "Bassa qualità"
			},
			"_size": {
				"large": "Taglia grande",
				"medium": "Taglia media",
				"small": "Taglia piccola"
			}
		},
		"_order": {
			"newest": "Più recenti",
			"oldest": "Meno recenti"
		},
		"_chat": {
			"messages": "Messaggi",
			"youAreNotAMemberOfThisRoomButInvited": "Non partecipi a questa stanza di chat, ma hai ricevuto un invito. Per partecipare, accetta l'invito.",
			"doYouAcceptInvitation": "Intendi accettare l'invito?"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "Mostra un segnaposto per immagini in alta qualità",
			"uiAnimations": "Animazione dell'interfaccia",
			"enablePullToRefresh": "Scorri e aggiorna",
			"enablePullToRefresh_description": "Clicca col mouse e gira la rotella.",
			"realtimeMode_description": "Connette al server e aggiorna il contenuto in tempo reale. Potrebbe aumentare l'uso dei dati e il consumo della batteria.",
			"contentsUpdateFrequency": "Frequenza di ricezione contenuti",
			"contentsUpdateFrequency_description": "Se l'impostazione è alta, verranno aggiornati più frequentemente, consumando più dati e più batteria.",
			"contentsUpdateFrequency_description2": "Quando la modalità è in tempo reale, arriveranno a prescindere.",
			"showUrlPreview": "Mostra anteprima dell'URL",
			"showAvailableReactionsFirstInNote": "Mostra le reazioni disponibili in alto",
			"showPageTabBarBottom": "Visualizza le schede della pagina nella parte inferiore",
			"emojiPaletteBanner": "Puoi salvare i le emoji predefinite da appuntare in alto nel raccoglitore emoji come tavolozza e personalizzare in che modo visualizzare il raccoglitore.",
			"enableAnimatedImages": "Attivare le immagini animate",
			"settingsPersistence_title": "Configurazione persistente",
			"settingsPersistence_description1": "Attivando le impostazioni persistenti si può evitare di riconfigurare il client successivamente.",
			"settingsPersistence_description2": "Potrebbe non essere possibile attivare, dipende dall'ambiente.",
			"autoplayEmbededPlayerOfUrlPreview": "Riproduci automaticamente le anteprime URL multimediali",
			"expandUrlPreviewAutomatically": "Espansione automatica delle anteprime URL"
		},
		"_preferencesProfile": {
			"manageProfiles": "Gestione profili",
			"shareSameProfileBetweenDevicesIsNotRecommended": "Si sconsiglia di condividere lo stesso profilo su più dispositivi.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Se intendi sincronizzare solo alcuni parametri di configurazione su più dispositivi, devi attivare  l'opzione \"Sincronizzazione tra dispositivi\" per ogni parametro interessato."
		},
		"_preferencesBackup": {
			"forceBackup": "Backup forzato delle impostazioni"
		},
		"_followApproval": {
			"groupTitle": "Approvazione dei Follow",
			"inactiveDescription": "Poiché i Follow sono soggetti ad approvazione, non si applicano le impostazioni basate sul periodo. Disattivando il sistema di approvazione, verranno nuovamente applicate le seguenti impostazioni.",
			"title": "Le richieste di follow da parte di nuovi account richiedono l'approvazione.",
			"autoAcceptDescription": "Anche se attivi \"Richiedi approvazione per le richieste di follow\" o \"Richiedi approvazione per le richieste di follow da nuovi account\", le richieste di follow provenienti da account che già segui verranno approvate automaticamente.",
			"description": "Le richieste di follow da profili registrati prima del tempo specificato verranno non verranno approvate. Questo non influisce sui Follower esistenti; se è attiva l'opzione “Accetta automaticamente le richieste di follow da chi mi segue”, le richieste di follow da quei profili verranno approvate automaticamente.",
			"local": "Richieste da profili locali",
			"localDescription": "Si calcola la durata relativamente alla data di iscrizione del profilo in questo server.",
			"remote": "Richieste da profili remoti",
			"remoteDescription": "Si calcola la durata in base a quando il profilo remoto è stato federato su questo server la prima volta; non si calcola la data di iscrizione sul server remoto.",
			"useDefault": "Utilizzare il valore predefinito (attualmente disabilitato)",
			"custom": "Periodo specifico",
			"period": "Periodo richiesto per l'iscrizione",
			"unit": "Unità",
			"invalidPeriod": "Periodo sbagliato. Indicare da 1 secondo fino al limite consentito."
		},
		"_delivery": {
			"_type": {
				"softwareSuspended": "Attualmente non disponibile perché il software non è più distribuito"
			}
		},
		"_announcement": {
			"autoArchiveAt": "Data e ora di archiviazione automatica",
			"autoArchiveAtDescription": "Dal momento specificato, la notifica verrà archiviata automaticamente. Se è vuoto, non verrà archiviata automaticamente.",
			"autoArchiveAtMustBeInFuture": "Specificare data e ora futura."
		},
		"_serverSettings": {
			"remoteNotesCleaning": "Pulizia automatica dei contenuti remoti",
			"remoteNotesCleaning_description": "Se abilitata, verranno periodicamente rimosse le vecchie Note remote senza relazioni, per ridurre il sovraccarico del sistema.",
			"remoteNotesCleaningMaxProcessingDuration": "Durata massima del processo di pulizia",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Periodo minimo di conservazione delle note",
			"deliverSuspendedSoftware": "Software fuori produzione",
			"deliverSuspendedSoftwareDescription": "A causa di vulnerabilità o altri motivi, puoi interrompere la distribuzione di un software da un server specificandone il nome e la versione. Le informazioni sono fornite dall'altro server e l'autenticità non è garantita. Puoi indicare un intervallo di versione semantica, ma specificando >= 2024.3.1 non verranno incluse le versioni personalizzate come ad esempio 2024.3.1-custom.0, pertanto ti consigliamo di specificare una versione come >= 2024.3.1-0.",
			"singleUserMode": "Modalità utenza singola",
			"singleUserMode_description": "Se sei l'unica persona a utilizzare questo server, l'abilitazione di questa modalità ottimizzerà le prestazioni.",
			"signToActivityPubGet": "Firma delle richieste GET",
			"signToActivityPubGet_description": "Normalmente questa opzione dovrebbe essere abilitata. Se si verificano problemi con la comunicazione federata, disabilitarla potrebbe migliorare la situazione, ma d'altro canto potrebbe rendere impossibile la comunicazione, a seconda del server.",
			"proxyRemoteFiles": "Proxy di file remoti",
			"proxyRemoteFiles_description": "Se abilitato, i file remoti verranno serviti tramite proxy. Utile per generare miniature delle immagini e proteggere la privacy degli utenti.",
			"allowExternalApRedirect": "Consenti reindirizzamenti per le query tramite ActivityPub",
			"allowExternalApRedirect_description": "Se abilitata, consente ad altri server di interrogare contenuti di terze parti tramite il tuo server, con conseguente potenziale falsificazione dei contenuti.",
			"userGeneratedContentsVisibilityForVisitor": "Visibilità dei contenuti generati dagli utenti ai non utenti",
			"userGeneratedContentsVisibilityForVisitor_description": "Questa funzionalità è utile per impedire che contenuti remoti inappropriati e difficili da moderare vengano inavvertitamente resi pubblici su Internet tramite il proprio server.",
			"userGeneratedContentsVisibilityForVisitor_description2": "Esistono dei rischi nell'esporre incondizionatamente su internet tutto il contenuto del tuo server, incluso il contenuto remoto ricevuto da altri server. In particolare, occorre prestare attenzione, perché le persone non consapevoli della federazione potrebbero erroneamente credere che il contenuto remoto sia stato invece creato all'interno del proprio server.",
			"restartServerSetupWizardConfirm_title": "Vuoi ripetere la procedura guidata di configurazione iniziale del server?",
			"restartServerSetupWizardConfirm_text": "Verranno ripristinate alcune tue impostazioni personalizzate.",
			"entrancePageStyle": "Stile della pagina di ingresso",
			"showTimelineForVisitor": "Mostra la Timeline a visitatori non autenticati",
			"showActivitiesForVisitor": "Mostrare la propria attività",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Tutto pubblico",
				"localOnly": "Pubblica solo contenuti locali, mantieni privati ​​i contenuti remoti",
				"none": "Tutto privato"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize": "Dimensione massima del file caricabile",
				"maxFileSize_caption": "Potrebbero esserci altre impostazioni nella fase precedente, come reverse proxy o CDN.",
				"maxFileSize_caption2": "La dimensione massima dei file caricabili sul server è {max}. Per consentire il caricamento di file più grandi, aumenta la dimensione nel file di configurazione Misskey.",
				"canSearchUsers": "Può cercare profili",
				"canCreateChannel": "Può creare canali",
				"uploadableFileTypes": "Tipi di file caricabili",
				"uploadableFileTypes_caption": "Specifica il tipo MIME. Puoi specificare più valori separandoli andando a capo, oppure indicare caratteri jolly con un asterisco (*). Ad esempio: image/*",
				"uploadableFileTypes_caption2": "A seconda del file, il tipo potrebbe non essere determinato. Se si desidera consentire tali file, aggiungere {x} alla specifica.",
				"noteDraftLimit": "Numero massimo di Note in bozza, lato server",
				"scheduledNoteLimit": "Quantità di Note pianificabili contemporaneamente",
				"watermarkAvailable": "Disponibilità della funzione filigrana"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "Abbiamo spostato esternamente il riconoscimento di media espliciti (sensitive-detector). Per usufruirne devi impostare un servizio separato e indicare di seguito la destinazione. Se non è impostata, non viene emesso alcun giudizio (contenuto NON esplicito).",
			"apiUrl": "URL di connessione a Sensitive-Detector",
			"apiUrlDescription": "L'URL di base del servizio (ad esempio http://localhost:3009). Collegandosi a una rete privata, autorizzare la rete nel parametro allowedPrivateNetworks nel file di configurazione.\nCollegandosi con un proxy, è anche necessario impostare proxyBypassHosts. Nel caso il campo sia vuoto, non vengono emessi giudizi di sensibilità.",
			"apiKey": "Chiave API",
			"apiKeyDescription": "Indicare il token di autenticazione (Bearer token), soltanto se occorre, altrimenti lasciare vuoto.",
			"timeout": "Timeout (ms)",
			"timeoutDescription": "Tempo limite per ogni richiesta",
			"maxImagesPerRequest": "Numero massimo di media per ogni richiesta",
			"maxImagesPerRequestDescription": "In caso ci siano più fotogrammi, come nei video, questo è il numero massimo di immagini da inviare in una richiesta. Oltre questo numero, il totale sarà diviso e inviato in sequenza.\nImpostare in modo che non superi il valore maxParts (default: 10) in Sensitive-Detector. Se viene superato, il media sarà considerato non esplicito."
		},
		"_theme": {
			"copyThemeCode": "Copia il codice del Tema"
		},
		"_time": {
			"month": "Mese"
		},
		"_permissions": {
			"write:admin:unset-mfa": "Può disattivare 2FA/MFA"
		},
		"_auth": {
			"alreadyAuthorized": "Questa applicazione è già autorizzata ad accedere."
		},
		"_widgetOptions": {
			"showHeader": "Mostra la testata",
			"transparent": "Sfondo trasparente",
			"height": "Altezza",
			"_button": {
				"colored": "Colorato"
			},
			"_clock": {
				"size": "Dimensioni",
				"thickness": "Spessore lancette",
				"thicknessThin": "Sottili",
				"thicknessMedium": "Medie",
				"thicknessThick": "Larghe",
				"graduations": "Quadrante",
				"graduationDots": "Punti",
				"graduationArabic": "Numeri",
				"fadeGraduations": "Sfumatura",
				"sAnimation": "Animazione dei secondi",
				"sAnimationElastic": "Realistica",
				"sAnimationEaseOut": "Morbida",
				"twentyFour": "Formato 24 ore",
				"labelTime": "Orario",
				"labelTz": "Fuso orario",
				"labelTimeAndTz": "Orario e fuso orario",
				"timezone": "Fuso orario",
				"showMs": "Millisecondi visibili",
				"showLabel": "Etichetta visibile"
			},
			"_jobQueue": {
				"sound": "Emetti un suono"
			},
			"_rss": {
				"url": "URL del Feed RSS",
				"refreshIntervalSec": "Intervallo di aggiornamento (in secondi)",
				"maxEntries": "Quantità massima visualizzabile"
			},
			"_rssTicker": {
				"shuffle": "Ordine casuale",
				"duration": "Velocità di scorrimento del ticker (in secondi)",
				"reverse": "Direzione inversa"
			},
			"_birthdayFollowings": {
				"period": "Durata"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "Alcuni file non sono stati caricati. Vuoi annullare l'operazione?",
			"uploaderTip": "Il file non è ancora stato caricato. Nel menu file (tre puntini), puoi ritagliare l'immagine, mettere la filigrana, decidere la presenza o l'assenza di compressione... Il file verrà caricato automaticamente quando pubblichi la Nota.",
			"showHowToUse": "Mostra il tutorial",
			"_howToUse": {
				"content_title": "Testo",
				"content_description": "Inserisci il contenuto che desideri pubblicare.",
				"toolbar_title": "Barra degli Strumenti",
				"toolbar_description": "Puoi allegare file e sondaggi, aggiungere Note, hashtag, inserire emoji e menzioni.",
				"account_title": "Menu profilo",
				"account_description": "Puoi cambiare il profilo col quale vuoi pubblicare, elencare bozze e pianificare le Note.",
				"visibility_title": "Visibilità",
				"visibility_description": "Puoi impostare il grado di visibilità delle Note.",
				"menu_title": "Menù",
				"menu_description": "Puoi svolgere varie azioni, come salvare in bozza, pianificare le annotazioni, regolare le reazioni ricevute e altro.",
				"submit_title": "Bottone invia",
				"submit_description": "Pubblica la Nota. Funziona anche con \"Ctrl + Invio\", oppure \"Cmd + Invio\"."
			}
		},
		"_notification": {
			"scheduledNotePosted": "Pubblicazione Nota pianificata",
			"scheduledNotePostFailed": "Impossibile pubblicare la Nota pianificata",
			"_types": {
				"scheduledNotePosted": "Nota pianificata correttamente",
				"scheduledNotePostFailed": "La pianificazione della Nota è fallita"
			}
		},
		"_deck": {
			"showHowToUse": "Guarda la spiegazione dell'interfaccia grafica",
			"_howToUse": {
				"addColumn_title": "Aggiungere colonne",
				"addColumn_description": "Puoi selezionare un tipo di colonna e aggiungerlo.",
				"settings_title": "Configurazione interfaccia grafica",
				"settings_description": "Puoi personalizzare i dettagli dell'interfaccia grafica.",
				"switchProfile_title": "Selettore profilo",
				"switchProfile_description": "Puoi salvare la disposizione dell'interfaccia grafica nel tuo profilo, affinché cambi con comodità."
			},
			"_columns": {
				"clip": "Clip"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "Ha cancellato la coda di Attività",
			"promoteQueue": "Ripeti le attività in coda",
			"unsetMfa": "L'autenticazione a due fattori (2FA7MFA) è stata disattivata"
		},
		"_fileViewer": {
			"usage": "In uso"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "Nascondi le miniature nell'anteprima URL",
				"description": "Le immagini in miniatura nell'anteprima URL non verranno più caricate."
			},
			"_disableUrlPreview": {
				"title": "Disabilita l'anteprima URL",
				"description": "Disabilita la funzione di anteprima URL. A differenza di una semplice immagine in miniatura, questo riduce il tempo necessario per caricare le informazioni collegate."
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "Segui i reindirizzamenti per visualizzare le anteprime",
			"allowRedirectDescription": "Se la URL inserita contiene un reindirizzamento, decidi di seguire il reindirizzamento fino alla destinazione, visualizzandone l'anteprima. Disabilitando questa opzione si risparmiano risorse del server, ma il contenuto effettivo dal reindirizzamento, non verrà visualizzato."
		},
		"_bootErrors": {
			"otherOption4": "Avvia Misskey in modalità sicura"
		},
		"_search": {
			"postFrom": "Pubblicazione dal",
			"postTo": "Pubblicazione al"
		},
		"_serverSetupWizard": {
			"installCompleted": "L'installazione di Misskey è completata!",
			"firstCreateAccount": "Per prima cosa, crea un account amministratore.",
			"accountCreated": "Il tuo account amministratore è stato creato!",
			"serverSetting": "Configurazione del server",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "Questa procedura guidata ti aiuterà a configurare facilmente il tuo server in modo ottimale.",
			"settingsYouMakeHereCanBeChangedLater": "Potrai anche modificare le impostazioni in seguito.",
			"howWillYouUseMisskey": "Come si usa Misskey?",
			"_use": {
				"single": "Modalità utenza singola",
				"single_description": "Se intendi usarlo come tuo server personale",
				"single_youCanCreateMultipleAccounts": "Anche se lo utilizzi come server per una sola persona, puoi creare più account in base alle tue esigenze.",
				"group": "Modalità multi utentza",
				"group_description": "Invita altre persone fidate ad usare il server insieme a te",
				"open": "Server aperto",
				"open_description": "Per ospitare un numero imprecisato di persone"
			},
			"openServerAdvice": "Ospitare un numero imprecisato di persone comporta dei rischi. Ti consigliamo di adottare un solido sistema di moderazione, in modo da poter gestire eventuali problemi che potrebbero presentarsi pubblicando contenuti proposti da altre persone, che potrebbero essere sconosciute.",
			"openServerAntiSpamAdvice": "Presta molta attenzione alla sicurezza, ad esempio attivando funzionalità anti-bot (iscrizioni automatiche) come reCAPTCHA. Questo può evitare che il tuo server diventi un trampolino di lancio per lo spam di altri.",
			"howManyUsersDoYouExpect": "Quante persone pensi che parteciperanno?",
			"_scale": {
				"small": "100 persone o meno (piccolo)",
				"medium": "Da 100 a 1000 persone (medio)",
				"large": "Oltre 1000 persone (grande)"
			},
			"largeScaleServerAdvice": "Configurare grandi server potrebbe richiedere conoscenze infrastrutturali avanzate, ad esempio, il bilanciamento del carico e la replicazione del database.",
			"doYouConnectToFediverse": "Vuoi connetterti al Fediverso?",
			"doYouConnectToFediverse_description1": "Collegandosi a una rete di server distribuiti, denominata Fediverso, potrai scambiare contenuti con altri server, tramite il protocollo di comunicazione ActivityPub.",
			"doYouConnectToFediverse_description2": "Connettersi al Fediverso è anche detto \"federazione\".",
			"youCanConfigureMoreFederationSettingsLater": "Puoi svolgere la configurazione avanzata anche dopo. Ad esempio specificando quali server possono federarsi.",
			"remoteContentsCleaning": "Pulizia automatica dei contenuti in arrivo",
			"remoteContentsCleaning_description": "Con la federazione funzionante, riceverai sempre più contenuti. Abilitando la pulizia automatica, i contenuti non referenziati e obsoleti verranno rimossi automaticamente dai tuoi server, risparmiando spazio di archiviazione.",
			"adminInfo": "Informazioni sull'amministratore",
			"adminInfo_description": "Imposta le informazioni dell'amministratore utilizzate per accettare le richieste.",
			"adminInfo_mustBeFilled": "Questa operazione è necessaria su un server aperto o se è attiva la federazione.",
			"followingSettingsAreRecommended": "Si consigliano le seguenti impostazioni:",
			"applyTheseSettings": "Applica questa impostazione",
			"skipSettings": "Salta l'installazione",
			"settingsCompleted": "Installazione completata!",
			"settingsCompleted_description": "Grazie per il tuo impegno. Adesso che hai completato la configurazione, puoi iniziare a utilizzare il tuo server.",
			"settingsCompleted_description2": "Le impostazioni dettagliate del server possono essere effettuate tramite il Pannello di controllo.",
			"donationRequest": "Per favore Fai una donazione",
			"_donationRequest": {
				"text1": "Misskey è un software libero sviluppato da volontari.",
				"text2": "Se puoi, ti preghiamo di prendere in considerazione l'idea di fare una donazione, così potremo continuare a sviluppare.",
				"text3": "Sono previsti anche dei vantaggi speciali per i sostenitori!"
			}
		},
		"_uploader": {
			"editImage": "Modifica immagine",
			"compressedToX": "Compresso in {x}",
			"savedXPercent": "{x}% risparmiati",
			"abortConfirm": "Alcuni file non sono stati caricati. Vuoi annullare l'operazione?",
			"doneConfirm": "Alcuni file non sono stati caricati. Vuoi completarli?",
			"maxFileSizeIsX": "La dimensione massima del file che puoi caricare è {x}.",
			"allowedTypes": "Tipi di file caricabili",
			"tip": "Il file non è ancora stato caricato. Puoi controllare, rinominare, comprimere, ritagliare, prima del caricamento. Quando hai finito, premi il bottone \"Carica\" ​​per completare."
		},
		"_clientPerformanceIssueTip": {
			"title": "Se ritieni che la batteria si stia scaricando troppo",
			"makeSureDisabledAdBlocker": "Disattiva il tuo AdBlocker",
			"makeSureDisabledAdBlocker_description": "Gli AdBlocker possono influire sulle prestazioni. Controlla se nel tuo sistema operativo, nel browser o nei componenti aggiuntivi è abilitato un AdBlocker.",
			"makeSureDisabledCustomCss": "Disabilita CSS personalizzato",
			"makeSureDisabledCustomCss_description": "La riscrittura degli stili CSS può influire sulle prestazioni. Assicurati di non avere CSS personalizzati o estensioni abilitate che sovrascrivano i tuoi stili.",
			"makeSureDisabledAddons": "Disabilitare le estensioni",
			"makeSureDisabledAddons_description": "Alcune estensioni potrebbero interferire con il funzionamento del client e comprometterne le prestazioni. Prova a disattivare le estensioni del browser e vedi se il problema persiste."
		},
		"_clip": {
			"tip": "Le clip sono una funzionalità che consente di raggruppare le Note."
		},
		"_userLists": {
			"tip": "Puoi creare un elenco di Note create da qualsiasi profilo. L'elenco è visualizzato come una sequenza temporale."
		},
		"watermark": "Filigrana",
		"defaultPreset": "Impostazioni predefinite",
		"_watermarkEditor": {
			"tip": "Puoi aggiungere una filigrana, ad esempio con i crediti alle tue immagini.",
			"quitWithoutSaveConfirm": "Uscire senza salvare?",
			"driveFileTypeWarn": "Formato file non supportato",
			"driveFileTypeWarnDescription": "Per favore seleziona un file immagine",
			"title": "Modifica la filigrana",
			"cover": "Coprire tutto",
			"repeat": "Disposizione",
			"preserveBoundingRect": "Fai in modo da non eccedere durante la rotazione",
			"opacity": "Opacità",
			"scale": "Dimensioni",
			"text": "Testo",
			"qr": "QR Code",
			"position": "Posizione",
			"margin": "Margine",
			"type": "Tipo",
			"image": "Immagini",
			"advanced": "Avanzato",
			"angle": "Angolo",
			"stripe": "Strisce",
			"stripeWidth": "Larghezza della linea",
			"stripeFrequency": "Il numero di linee",
			"polkadot": "A pallini",
			"checker": "Scacchiera",
			"polkadotMainDotOpacity": "Opacità del punto principale",
			"polkadotMainDotRadius": "Dimensione del punto principale",
			"polkadotSubDotOpacity": "Opacità del punto secondario",
			"polkadotSubDotRadius": "Dimensione del punto secondario",
			"polkadotSubDotDivisions": "Quantità di punti secondari",
			"leaveBlankToAccountUrl": "Il valore vuoto indica la URL dell'account",
			"failedToLoadImage": "Impossibile caricare l'immagine"
		},
		"_imageEffector": {
			"title": "Effetto",
			"addEffect": "Aggiungi effetto",
			"discardChangesConfirm": "Scarta le modifiche ed esci?",
			"failedToLoadImage": "Impossibile caricare l'immagine",
			"_fxs": {
				"chromaticAberration": "Aberrazione cromatica",
				"glitch": "Glitch",
				"mirror": "Specchio",
				"invert": "Inversione colore",
				"grayscale": "Bianco e nero",
				"blur": "Sfocatura",
				"pixelate": "Mosaico",
				"vignette": "Vignettatura",
				"bloom": "Colorito",
				"colorAdjust": "Correzione Colore",
				"colorClamp": "Compressione del colore",
				"colorClampAdvanced": "Compressione del colore (avanzata)",
				"distort": "Distorsione",
				"threshold": "Soglia",
				"zoomLines": "Linea di saturazione",
				"stripe": "Strisce",
				"polkadot": "A pallini",
				"checker": "Scacchiera",
				"blockNoise": "Attenua rumore",
				"tearing": "Strappa immagine",
				"fill": "Riempimento"
			},
			"_fxProps": {
				"angle": "Angolo",
				"scale": "Dimensioni",
				"size": "Dimensioni",
				"radius": "Raggio",
				"samples": "Quantità di campioni",
				"offset": "Posizione",
				"color": "Colore",
				"opacity": "Opacità",
				"additiveBlend": "Sintesi aggiuntiva",
				"normalize": "Normalizza",
				"amount": "Quantità",
				"lightness": "Chiaro",
				"contrast": "Contrasto",
				"hue": "Tinta",
				"brightness": "Luminosità",
				"saturation": "Saturazione",
				"max": "Valore massimo",
				"min": "Valore minimo",
				"direction": "Orientamento",
				"phase": "Fasare",
				"frequency": "Frequenza",
				"strength": "Forza",
				"glitchChannelShift": "Glitch cambio canale",
				"seed": "Seme",
				"redComponent": "Rosso composito",
				"greenComponent": "Verde composito",
				"blueComponent": "Blu composito",
				"threshold": "Soglia",
				"centerX": "Centro orizzontale",
				"centerY": "Centro verticale",
				"density": "Densità",
				"zoomLinesOutlineThickness": "Spessore del bordo",
				"zoomLinesMaskSize": "Ampiezza del diametro",
				"circle": "Circolare"
			}
		},
		"drafts": "Bozze",
		"_drafts": {
			"select": "Selezionare bozza",
			"cannotCreateDraftAnymore": "Hai superato il numero massimo di bozze ammissibili.",
			"cannotCreateDraft": "Impossibile creare una bozza di questo contenuto.",
			"delete": "Elimina bozza",
			"deleteAreYouSure": "Vuoi davvero eliminare la bozza?",
			"noDrafts": "Non c'è nessuna bozza.",
			"replyTo": "Rispondere a {user}",
			"quoteOf": "Citare la nota di {user}",
			"postTo": "Inserire in {channel}",
			"saveToDraft": "Salva come bozza",
			"restoreFromDraft": "Recuperare dalle bozze",
			"restore": "Ripristina",
			"listDrafts": "Elenco bozze",
			"schedule": "Pianifica pubblicazione",
			"listScheduledNotes": "Elenca Note pianificate",
			"cancelSchedule": "Annulla pianificazione"
		},
		"qr": "QR Code",
		"_qr": {
			"showTabTitle": "Visualizza",
			"readTabTitle": "Leggere",
			"shareTitle": "{name} {acct}",
			"shareText": "Seguimi nel Fediverso!",
			"chooseCamera": "Seleziona fotocamera",
			"cannotToggleFlash": "Flash non controllabile",
			"turnOnFlash": "Accendi il flash",
			"turnOffFlash": "Spegni il flash",
			"startQr": "Inizia lettura QR Code",
			"stopQr": "Interrompi lettura QR Code",
			"noQrCodeFound": "Non trovo alcun QR Code",
			"scanFile": "Scansiona immagine nel dispositivo",
			"raw": "Testo",
			"mfm": "MFM"
		},
		"sendPushNotificationReadMessageCaption": "Potrebbe influire negativamente sulla durata della batteria."
	},
	"ko-KR": {
		"cancelFollowRequestConfirm": "{name}(으)로의 팔로우 신청을 취소하시겠습니까?",
		"rejectFollowRequestConfirm": "{name}(으)로부터의 팔로우 신청을 거부하시겠습니까?",
		"selectClip": "클립 선택",
		"softwareName": "소프트웨어 이름",
		"preprocessing": "준비중",
		"uploadNFiles": "{n}개의 파일을 업로",
		"readAllChatMessages": "모든 메시지를 읽은 상태로 표시",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "'{x}'가 켜져 있습니다. 동기화를 끄고 수동으로 모드를 변경하겠습니까?",
		"unselectFolder": "폴더 선택 해제",
		"dropHereToUpload": "업로드할 파일을 여기로 드롭하십시오",
		"uploadFolderDeletionConfirm": "이 폴더는 기본 업로드 위치로 지정되어 있습니다. 삭제하면 기본 업로드 위치 지정이 해제되고, 이후 파일은 루트 폴더에 업로드됩니다.",
		"showMediaListByGridInWideArea": "화면 폭이 넓을 때는 미디어 목록을 가로로 표시하기",
		"newNote": "새로운 노트",
		"notificationSoundSettings": "알림 설정",
		"unsetMfa": "2단계 인증 해제",
		"unsetMfaConfirm": "2단계 인증을 해제하시겠습니까?",
		"removeFromAntenna": "이 안테나에서 삭제",
		"removeNoteFromAntennaConfirm": "'{name}'으로부터의 노트를 삭제하시겠습니까?",
		"disableShowingAnimatedImages_caption": "이 설정에 상관없이 애니메이션 이미지가 재생되지 않을 때는 브라우저·OS의 액티비티 설정이나 절전 모드 설정 등이 간섭하고 있는 경우가 있습니다.",
		"needToRestartServerToApply": "변경 사항은 새로고침이 필요합니다.",
		"cannotUploadBecauseUnallowedFileType": "허가되지 않은 유형의 파일이기에 업로드할 수 없습니다.",
		"cannotUploadBecauseNoSuchFolder": "업로드할 폴더를 찾을 수 없습니다. 기본 업로드 위치 설정을 확인해 주세요.",
		"pleaseAllowPushNotification": "브라우저의 알림 설정을 허가해 주십시오.",
		"browserPushNotificationDisabled": "알림 송신 권한 얻기에 실패했습니다.",
		"browserPushNotificationDisabledDescription": "{serverName}에서의 알림 송신 권한이 없습니다. 브라우저의 설정에서 알림을 허가해 다시 시도해 주십시오.",
		"cannotPreview": "미리 볼 수 없음",
		"custom": "커스텀",
		"usersSearchNotAvailable": "유저 검색을 이용하실 수 없습니다.",
		"showRoleBadgesOfRemoteUsers": "리모트 유저의 역할 배지 표시",
		"notifyUsers": "게시물 알림을 설정한 사용자",
		"emailVerificationFailedError": "메일 주소 확인에 실패했습니다. 확인에 필요한 URL의 유효기간이 지났을 가능성이 있습니다.",
		"cannotSelectSensitiveMedia": "민감한 미디어는 선택할 수 없습니다.",
		"cannotSelectSensitiveMediaDescription": "자신이 민감함 설정을 하고 있지 않음에도 이 에러가 나온 경우, 자동 판정에 의해 민감한 미디어로 간주됐을 수 있습니다.\n서버의 규칙과 대조했을 때 불필요한 경우에는 파일의 민감함 설정을 해제하고 한 번 더 시도해 주십시오.",
		"draft": "초안",
		"draftsAndScheduledNotes": "초안과 예약 게시물",
		"preferenceSyncConflictChoiceMerge": "병합",
		"directMessage": "채팅하기",
		"directMessage_short": "메시지",
		"driveAboutTip": "드라이브는 이전에 업로드한 파일 목록을 표시해요. <br>\n노트에 첨부할 때 다시 사용하거나 나중에 게시할 파일을 미리 업로드할 수 있어요. <br>\n<b>파일을 삭제하면, 지금까지 그 파일을 사용한 모든 장소(노트, 페이지, 아바타, 배너 등)에서도 보이지 않게 되므로 주의해 주세요. 폴더를 만들고 정리할 수도 있어요.</b><br>",
		"scrollToClose": "스크롤하여 닫기",
		"advice": "참고",
		"realtimeMode": "실시간 모드",
		"turnItOn": "켜기",
		"turnItOff": "끄기",
		"emojiMute": "이모티콘 뮤트",
		"emojiUnmute": "이모티콘 뮤트 해제",
		"muteX": "{x}를 뮤트",
		"unmuteX": "{x}의 뮤트를 해제",
		"abort": "중지",
		"tip": "팁과 유용한 정보",
		"redisplayAllTips": "모든 '팁과 유용한 정보'를 재표시",
		"hideAllTips": "모든 '팁과 유용한 정보'를 비표시",
		"defaultImageCompressionLevel": "기본 이미지 압축 정도",
		"defaultImageCompressionLevel_description": "낮추면 화질을 유지합니다만 파일 크기는 증가합니다. <br>높이면 파일 크기를 줄일 수 있습니다만 화질은 저하됩니다.",
		"defaultCompressionLevel": "기본 압축 정도 ",
		"defaultCompressionLevel_description": "낮추면 품질을 유지합니다만 파일 크기는 증가합니다. <br>높이면 파일 크기를 줄일 수 있습니다만 품질은 저하됩니다.",
		"inMinutes": "분",
		"inDays": "일",
		"safeModeEnabled": "세이프 모드가 활성화돼있습니다",
		"pluginsAreDisabledBecauseSafeMode": "세이프 모드가 활성화돼있기에 플러그인은 전부 비활성화됩니다.",
		"customCssIsDisabledBecauseSafeMode": "세이프 모드가 활성화돼있기에 커스텀 CSS는 적용되지 않습니다.",
		"themeIsDefaultBecauseSafeMode": "세이프 모드가 활성화돼있는 동안에는 기본 테마가 사용됩니다. 세이프 모드를 끄면 원래대로 돌아옵니다.",
		"thankYouForTestingBeta": "베타 버전의 검증에 협력해 주셔서 감사합니다!",
		"createUserSpecifiedNote": "사용자 지정 노트를 작성",
		"schedulePost": "게시 예약",
		"scheduleToPostOnX": "{x}에 게시를 예약합니다.",
		"scheduledToPostOnX": "{x}에 게시가 예약돼있습니다.",
		"schedule": "예약",
		"scheduled": "예약",
		"widgets": "위젯",
		"deviceInfo": "장치 정보",
		"deviceInfoDescription": "기술적 문의의 경우 아래의 정보를 병기하면 문제의 해결에 도움이 됩니다.",
		"youAreAdmin": "당신은 관리자입니다.",
		"frame": "프레임",
		"presets": "프리셋",
		"zeroPadding": "0으로 채우기",
		"nothingToConfigure": "설정 항목이 없습니다.",
		"viewRenotedChannel": "리노트된 채널 보기",
		"previewingTheme": "테마 미리보기 중",
		"previewingThemeRestore": "복구",
		"accessToken": "접근 토큰",
		"chooseEmojiPalette": "이모지 팔레트 선택",
		"addToEmojiPalette": "이모지 팔레트에 추가",
		"emojiPaletteAlreadyAddedConfirm": "이 이모지는 이미 이 이모지 팔레트에 포함돼있습니다. 다시 추가하시겠습니까?",
		"append": "맨뒤에 추가",
		"prepend": "맨앞에 추가",
		"urlPreviewSensitiveList": "썸네일 표시 제한 URL",
		"urlPreviewSensitiveListDescription": "공백으로 구분하면 AND 지정으로 되고, 줄내림으로 구분하면 OR 지정으로 됩니다. 슬래시로 감싸면 정규 표현으로 됩니다. 일치한 경우에 썸네일이 표시되지 않게 됩니다.",
		"pixelatedZoom": "픽셀 아트 확대 모드",
		"_imageEditing": {
			"_vars": {
				"caption": "파일 설명",
				"filename": "파일명",
				"filename_without_ext": "확장자가 없는 파일명",
				"year": "촬영한 해",
				"month": "촬영한 달",
				"day": "촬영한 날",
				"hour": "촬영한 시각(시)",
				"minute": "촬영한 시각(분)",
				"second": "촬영한 시각(초)",
				"camera_model": "카메라 이름",
				"camera_lens_model": "렌즈 이름",
				"camera_mm": "초점 거리",
				"camera_mm_35": "초점 거리(35m판 환산)",
				"camera_f": "조리개 조절",
				"camera_s": "셔터 속도",
				"camera_iso": "ISO 감도",
				"gps_lat": "위도",
				"gps_long": "경도"
			}
		},
		"_imageFrameEditor": {
			"title": "프레임 편집",
			"tip": "이미지에 프레임이나 메타 데이터를 포함한 라벨을 추가해 장식할 수 있습니다.",
			"header": "헤더",
			"footer": "꼬리말",
			"borderThickness": "테두리의 폭",
			"labelThickness": "라벨의 폭",
			"labelScale": "라벨의 스케일",
			"centered": "중앙 정렬",
			"captionMain": "캡션(대)",
			"captionSub": "캡션(소)",
			"availableVariables": "이용 가능한 변수",
			"withQrCode": "QR 코드",
			"backgroundColor": "배경색",
			"textColor": "글꼴 색상",
			"font": "폰트",
			"fontSerif": "명조체",
			"fontSansSerif": "고딕체",
			"quitWithoutSaveConfirm": "보존하지 않고 종료하시겠습니까?",
			"failedToLoadImage": "이미지 로드에 실패했습니다."
		},
		"_compression": {
			"_quality": {
				"high": "고품질",
				"medium": "중간 품질",
				"low": "저품질"
			},
			"_size": {
				"large": "대형",
				"medium": "중형",
				"small": "소형"
			}
		},
		"_order": {
			"newest": "최신 순",
			"oldest": "오래된 순"
		},
		"_chat": {
			"messages": "메시지",
			"youAreNotAMemberOfThisRoomButInvited": "이 방의 참가자가 아니지만 초대를 받았습니다. 참가하려면 초대를 수락하세요.",
			"doYouAcceptInvitation": "초대를 수락하시겠습니까?"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "고화질 이미지의 플레이스홀더를 표시",
			"uiAnimations": "UI 애니메이션",
			"enablePullToRefresh": "계속해서 갱신",
			"enablePullToRefresh_description": "마우스에서 휠을 누르면서 드래그해요.",
			"realtimeMode_description": "서버에 접속하고 실시간으로 콘텐츠를 업데이트합니다. 데이터 사용량과 배터리의 소비가 증가할 수 있습니다.",
			"contentsUpdateFrequency": "콘텐츠의 업데이트 빈도",
			"contentsUpdateFrequency_description": "높을수록 실시간으로 콘텐츠가 업데이트됩니다만, 성능이 저하되고 데이터 사용량과 배터리의 소비가 증가합니다.",
			"contentsUpdateFrequency_description2": "실시간 모드가 켜져 있을 때는 이 설정과 상관없이 실시간으로 콘텐츠가 업데이트됩니다.",
			"showUrlPreview": "URL 미리보기 표시",
			"showAvailableReactionsFirstInNote": "이용 가능한 리액션을 선두로 표시",
			"showPageTabBarBottom": "페이지의 탭 바를 아래쪽에 표시",
			"emojiPaletteBanner": "이모티콘 선택기에 고정 표시되는 프리셋을 팔레트로 등록하거나 선택기의 표시 방법을 커스터마이징할 수 있습니다.",
			"enableAnimatedImages": "애니메이션 이미지 활성화",
			"settingsPersistence_title": "설정 영구화",
			"settingsPersistence_description1": "설정 영구화를 활성화하면 설정 정보를 잃어버리는 것을 방지할 수 있습니다.",
			"settingsPersistence_description2": "환경에 따라 활성화되지 않을 수 있습니다.",
			"autoplayEmbededPlayerOfUrlPreview": "URL 미리보기의 임베드 플레이어 자동 재생",
			"expandUrlPreviewAutomatically": "URL 미리보기 자동확장"
		},
		"_preferencesProfile": {
			"manageProfiles": "프로파일 관리",
			"shareSameProfileBetweenDevicesIsNotRecommended": "여러 장치에서 같은 프로파일을 공유하는 것은 권장하지 않습니다.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "여러 장치에서 동기화하고 싶은 설정 항목이 있는 경우에는 개별로 '여러 장치에서 동기화' 옵션을 활성화해 주십시오."
		},
		"_preferencesBackup": {
			"forceBackup": "설정 강제 백업"
		},
		"_followApproval": {
			"groupTitle": "팔로우 승인",
			"inactiveDescription": "모든 팔로우가 승인제로 되어 기간에 따른 설정은 적용되지 않습니다. 팔로우의 승인제를 해제하면 아래의 설정이 다시 적용됩니다.",
			"title": "새로운 계정으로부터의 팔로우를 승인제로 변경",
			"autoAcceptDescription": "팔로우를 승인제로 한 경우나 새로운 계정으로부터의 팔로우를 보류하는 경우에도 사용자님께서 팔로우하고 있는 상대는 자동 승인됩니다.",
			"description": "지정한 기간이 경과하지 않은 상대로부터의 팔로우를 팔로우 요청으로 보류합니다. 기존 팔로워에는 영향을 끼치지 않습니다. 팔로우하고 있는 상대의 자동 승인이 활성화된 경우, 그 상대는 자동 승인됩니다.",
			"local": "로컬 유저로부터의 팔로우",
			"localDescription": "이 서버에서의 계정 생성으로부터의 기간으로 판정됩니다.",
			"remote": "리모트 유저로부터의 팔로우",
			"remoteDescription": "상대 서버에서의 생성 시각이 아닌 이 서버가 처음 그 계정을 인식한 뒤부터의 기간으로 판정됩니다.",
			"useDefault": "미리 정해둔 값을 사용 (현재는 유효하지 않음)",
			"custom": "기간 지정",
			"period": "승인이 필요한 기간",
			"unit": "단위",
			"invalidPeriod": "기간이 올바르지 않습니다. 1초 이상의 기간을 지정 가능한 범위 내에 입력해 주십시오."
		},
		"_delivery": {
			"_type": {
				"softwareSuspended": "전달 정지 중인 소프트웨어이므로 정지 중"
			}
		},
		"_announcement": {
			"autoArchiveAt": "자동 아카이브 날짜 및 시각",
			"autoArchiveAtDescription": "지정한 날짜 및 시각이 지나면 이 알림은 자동적으로 아카이브됩니다. 빈칸일 경우에는 자동적으로 아카이브되지 않습니다.",
			"autoArchiveAtMustBeInFuture": "자동 아카이브 날짜 및 시각에는 현재보다 후의 날짜 및 시각으로 지정해 주십시오."
		},
		"_serverSettings": {
			"remoteNotesCleaning": "리모트 서버 노트 자동 정리 ",
			"remoteNotesCleaning_description": "더 이상 사용되지 않는 오래된 리모트 노트를 정기적으로 정리하여, 데이터 베이스의 사용량을 절약할 수 있습니다.",
			"remoteNotesCleaningMaxProcessingDuration": "리모트 노트 자동 정리 최대 실행 시간",
			"remoteNotesCleaningExpiryDaysForEachNotes": "리모트 노트 저장 최소 일수",
			"deliverSuspendedSoftware": "전달 정지 중인 소프트웨어",
			"deliverSuspendedSoftwareDescription": "취약성 등의 이유로 서버의 소프트웨어 이름 및 버전 범위를 지정하여 전달을 정지할 수 있어요. 이 버전 정보는 서버가 제공한 것이며 신뢰성은 보장되지 않아요. 버전 지정에는 semver의 범위 지정을 사용할 수 있지만, >= 2024.3.1로 지정하면 2024.3.1-custom.0과 같은 custom.0과 같은 custom 버전이 포함되지 않기 때문에 >= 2024.3.1-0과 같이 prerelease를 지정하는 것이 좋아요.",
			"singleUserMode": "1인 모드",
			"singleUserMode_description": "이 서버의 이용자가 자신 뿐인 경우, 이 모드를 활성화하면 동작이 최적화됩니다.",
			"signToActivityPubGet": "GET 요청에 사인",
			"signToActivityPubGet_description": "보통의 경우 활성화해 주십시오. 연합의 통신에 관한 문제가 있는 경우, 비활성화하면 개선되는 경우도 있습니다만, 서버에 따라서는 통신이 불가능해지는 경우도 있습니다.",
			"proxyRemoteFiles": "리모트 파일 프록시",
			"proxyRemoteFiles_description": "활성화하면 리모트 파일을 프록시로 제공합니다. 이미지의 섬네일 생성이나 유저의 개인정보 보호에 도움을 줍니다.",
			"allowExternalApRedirect": "ActivityPub 경유 조회에 리디렉션 허가",
			"allowExternalApRedirect_description": "활성화하면 다른 서버가 이 서버를 통해 제3자의 콘텐츠를 조회할 수 있습니다만, 콘텐츠의 사칭 문제가 생길 수 있습니다.",
			"userGeneratedContentsVisibilityForVisitor": "비이용자에 대한 유저 작성 콘텐츠의 공개 범위",
			"userGeneratedContentsVisibilityForVisitor_description": "조정을 하기 힘든 부적절한 리모트 콘텐츠 등이 자신의 서버 경유로 의도치 않게 인터넷에 공개되는 문제의 방지 등에 도움을 줍니다.",
			"userGeneratedContentsVisibilityForVisitor_description2": "서버에서 받은 리모트 콘텐츠를 포함해 서버 내의 모든 콘텐츠를 무조건 인터넷에 공개하는 것에는 위험이 따릅니다. 특히, 분산형 특성에 대해 모르는 열람자에게는 리모트 콘텐츠여도 서버 내에서 작성된 콘텐츠라고 잘못 인식할 수 있기에 주의가 필요합니다.",
			"restartServerSetupWizardConfirm_title": "서버의 초기 설정 위자드를 재시도하시겠습니까?",
			"restartServerSetupWizardConfirm_text": "현재 일부 설정은 리셋됩니다.",
			"entrancePageStyle": "입구 페이지의 스타일",
			"showTimelineForVisitor": "타임라인 표시",
			"showActivitiesForVisitor": "액티비티 표시하기",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "모두 공개",
				"localOnly": "로컬 콘텐츠만 공개하고 리모트 콘텐츠는 비공개",
				"none": "모두 비공개"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize": "업로드 가능한 최대 파일 크기",
				"maxFileSize_caption": "리버스 프록시나 CDN 등 전단에서 다른 설정값이 존재하는 경우가 있습니다.",
				"maxFileSize_caption2": "서버 전체의 최대 파일 크기 설정은 {max}입니다. 이보다 큰 파일을 업로드하려면 Misskey 설정 파일에서 이 설정을 늘려주십시오.",
				"canSearchUsers": "유저 검색 이용",
				"canCreateChannel": "패널 생성",
				"uploadableFileTypes": "업로드 가능한 파일 유형",
				"uploadableFileTypes_caption": "MIME 유형을 ",
				"uploadableFileTypes_caption2": "파일에 따라서는 유형을 검사하지 못하는 경우가 있습니다. 그러한 파일을 허가하는 경우에는 {x}를 지정으로 추가해주십시오.",
				"noteDraftLimit": "서버측 노트 초안 작성 가능 수",
				"scheduledNoteLimit": "예약 게시물의 동시 작성 가능 수",
				"watermarkAvailable": "워터마크 기능의 사용 여부"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "민감한 미디어 판정은 외부 서비스(sensitive-detector)로 분리됐습니다. 이 기능을 이용하려면 별도 사이드카 서비스를 설정하고, 아래의 접속 위치를 설정해야 합니다. 접속 위치가 설정되지 않은 경우에는 판정이 이루어지지 않습니다. (민감하지 않음 처리)",
			"apiUrl": "판정 서비스의 접속 위치 URL",
			"apiUrlDescription": "sensitive-detector 서비스의 베이스 URL(예시: http://localhost:3009). 프라이빗 네트워크상의 서비스에 접속하는 경우에는 설정 파일의 allowedPrivateNetworks로 접속 위치 네트워크를 허가해 주십시오. 프록시를 사용하고 있는 경우에는 proxyBypassHosts도 설정해 주십시오. 비어있으면 민감함 판정은 이루어지지 않습니다.",
			"apiKey": "API 키",
			"apiKeyDescription": "판정 서비스 측에서 인증(Bearer 토큰)을 설정하고 있는 경우에 입력합니다. 설정하고 있지 않은 경우에는 빈칸으로 둬주십시오.",
			"timeout": "타임아웃 (밀리초)",
			"timeoutDescription": "판정 요청 1회당 타임아웃 시간입니다.",
			"maxImagesPerRequest": "한 요청당 최대 이미지 수",
			"maxImagesPerRequestDescription": "동영상 등 여러 프레임을 판정할 때, 한 번의 요청에 모아서 보내는 이미지의 최대 장수입니다. 이를 넘으면 분할해 순차적으로 송신됩니다. sensitive-detector 측의 maxParts 설정(기본: 10)을 남지 않도록 설정해 주십시오. 넘은 경우에는 그 청크는 전부 민감하지 않음 처리로 됩니다."
		},
		"_theme": {
			"copyThemeCode": "테마 코드 복사"
		},
		"_time": {
			"month": "개월"
		},
		"_permissions": {
			"write:admin:unset-mfa": "사용자의 2단계 인증 해제"
		},
		"_auth": {
			"alreadyAuthorized": "이 애플리케이션은 이미 접근이 허가돼있습니다."
		},
		"_widgetOptions": {
			"showHeader": "해더를 표시",
			"transparent": "배경을 투명하게 설정",
			"height": "높이",
			"_button": {
				"colored": "색 입히기"
			},
			"_clock": {
				"size": "크기",
				"thickness": "시곗바늘의 두께",
				"thicknessThin": "얇게",
				"thicknessMedium": "보통",
				"thicknessThick": "굵게",
				"graduations": "문자반의 눈금",
				"graduationDots": "도트",
				"graduationArabic": "아라비아 숫자",
				"fadeGraduations": "눈금 페이드",
				"sAnimation": "초침 애니메이션",
				"sAnimationElastic": "사실적으로",
				"sAnimationEaseOut": "매끄럽게",
				"twentyFour": "24시간 표시",
				"labelTime": "시각",
				"labelTz": "시간대",
				"labelTimeAndTz": "시각과 시간대",
				"timezone": "시간대",
				"showMs": "밀리초 표시",
				"showLabel": "레이블 표시"
			},
			"_jobQueue": {
				"sound": "소리 재생"
			},
			"_rss": {
				"url": "RSS 필드의 URL",
				"refreshIntervalSec": "갱신 간격(초)",
				"maxEntries": "최대 표시 건수"
			},
			"_rssTicker": {
				"shuffle": "표시 순서 셔플",
				"duration": "티커 스크롤 속도(초)",
				"reverse": "역방향으로 스크롤"
			},
			"_birthdayFollowings": {
				"period": "기간"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "업로드되지 않은 파일이 있습니다만, 없애고 폼을 닫겠습니까?",
			"uploaderTip": "파일이 아직 업로드돼있지 않습니다. 파일 메뉴에서 이름 바꾸기나 이미지의 자르기, 워터마크 넣기, 압축의 유무 등을 설정할 수 있습니다. 파일은 노트 게시 시 자동으로 업로드됩니다.",
			"showHowToUse": "입력란의 설명 표시",
			"_howToUse": {
				"content_title": "본문",
				"content_description": "게시할 내용을 입력합니다.",
				"toolbar_title": "도구 모음",
				"toolbar_description": "파일이나 설문의 첨부, 주석이나 해시태그 설정, 이모티콘이나 멘션의 삽입 등을 할 수 있습니다.",
				"account_title": "계정 메뉴",
				"account_description": "게시할 계정을 교체하거나, 계정에 보존한 초안 및 예약 게시물을 목록으로 볼 수 있습니다.",
				"visibility_title": "공개 범위",
				"visibility_description": "노트 공개 범위의 설정을 할 수 있습니다.",
				"menu_title": "메뉴",
				"menu_description": "초안의 보존, 게시 예약, 리액션의 설정 등 그 외의 액션을 할 수 있습니다.",
				"submit_title": "게시 버튼",
				"submit_description": "노트를 게시합니다. Ctrl + Enter / Cmd + Enter로도 게시할 수 있습니다."
			}
		},
		"_notification": {
			"scheduledNotePosted": "예약 노트가 게시됐습니다.",
			"scheduledNotePostFailed": "예약 노트의 게시에 실패했습니다.",
			"_types": {
				"scheduledNotePosted": "예약 게시에 성공했습니다",
				"scheduledNotePostFailed": "예약 게시에 실패했습니다"
			}
		},
		"_deck": {
			"showHowToUse": "UI 설명 보기",
			"_howToUse": {
				"addColumn_title": "칼럼 추가",
				"addColumn_description": "칼럼의 종류를 선택해 추가할 수 있습니다.",
				"settings_title": "UI 설정",
				"settings_description": "덱 UI의 상세 설정을 할 수 있습니다.",
				"switchProfile_title": "프로파일 전환",
				"switchProfile_description": "UI의 레이아웃을 프로파일로 저장하고 언제든지 전환할 수 있습니다."
			},
			"_columns": {
				"clip": "클립"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "작업 대기열 비우기",
			"promoteQueue": "큐의 작업을 재시도",
			"unsetMfa": "사용자의 2단계 인증 해제"
		},
		"_fileViewer": {
			"usage": "이용"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "URL 미리보기의 섬네일을 비표시",
				"description": "URL 미리보기의 섬네일 이미지를 불러올 수 없게 됩니다."
			},
			"_disableUrlPreview": {
				"title": "URL 미리보기 비활성화",
				"description": "URL 미리보기 기능을 비활성화합니다. 섬네일 이미지와 달리 링크 정보 불러오기 자체를 줄일 수 있습니다."
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "미리보기 위치의 리디렉션 허가",
			"allowRedirectDescription": "입력된 URL이 리디렉션될 경우, 그 리디렉션 위치를 따라 미리보기를 표시할 것인지 설정합니다. 비활성화하면 서버 리소스를 절약할 수 있습니다만, 리디렉션 위치의 내용은 표시되지 않습니다."
		},
		"_bootErrors": {
			"otherOption4": "Misskey를 세이프 모드로 열기"
		},
		"_search": {
			"postFrom": "게시 날짜 from",
			"postTo": "게시 날짜 to"
		},
		"_serverSetupWizard": {
			"installCompleted": "Misskey의 설치가 완료됐습니다!",
			"firstCreateAccount": "먼저 관리자 계정을 만듭시다.",
			"accountCreated": "관리자 계정이 만들어졌습니다!",
			"serverSetting": "서버 설정",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "이 위자드로 쉽게 최적화된 서버의 설정을 할 수 있습니다.",
			"settingsYouMakeHereCanBeChangedLater": "이 설정은 나중에 변경 가능합니다.",
			"howWillYouUseMisskey": "Misskey를 어떻게 사용하십니까?",
			"_use": {
				"single": "1인 서버",
				"single_description": "자신 전용 서버로 혼자서 사용",
				"single_youCanCreateMultipleAccounts": "1인 서버로 운영하는 경우에도 계정은 필요에 따라 여러 개 만들 수 있습니다.",
				"group": "그룹 서버",
				"group_description": "신뢰 가능한 다른 유저를 초대해 여러 명이 사용",
				"open": "오픈 서버",
				"open_description": "불특정 다수의 유저를 받아들이는 운영을 함"
			},
			"openServerAdvice": "불특정 다수의 유저를 받아들이는 것에는 위험이 따릅니다. 문제에 대처할 수 있도록 확실한 조정 체제로 운영하는 것을 권장합니다.",
			"openServerAntiSpamAdvice": "자신의 서버가 스팸으로 사용되지 않게끔 reCAPTCHA라는 안티 봇 기능을 활성화하는 등 보안에 대해서도 세심한 주의가 필요합니다.",
			"howManyUsersDoYouExpect": "어느 정도의 인원으로 생각 중이십니까?",
			"_scale": {
				"small": "100명 이하(소규모)",
				"medium": "100명 이상 1000명 이하(중간 규모)",
				"large": "1000명 이상(대규모)"
			},
			"largeScaleServerAdvice": "대규모 서버에서는 부하분산이나 데이터베이스의 복제 등 높은 인프라스트럭처 지식이 필요할 수 있습니다.",
			"doYouConnectToFediverse": "Fediverse에 접속하시겠습니까?",
			"doYouConnectToFediverse_description1": "분산형 서버로 구성된 네트워크(Fediverse)에 접속하면 다른 서버와 서로 콘텐츠의 주고받기를 할 수 있습니다.",
			"doYouConnectToFediverse_description2": "Fediverse에 접속하는 것을 '연합'이라고도 부릅니다.",
			"youCanConfigureMoreFederationSettingsLater": "나중에 연합 가능한 서버의 지정 등 고급 설정을 할 수 있습니다.",
			"remoteContentsCleaning": "리모트 콘텐츠 자동 정리",
			"remoteContentsCleaning_description": "연합 중인 서버가 있는 경우, 리모트 서버에서 대단히 많은 콘텐츠를 받아오게 됩니다. 자동 정리 기능을 활성화하면, 오래되고 서버에서 더 이상 조회되지 않는 콘텐츠를 자동으로 서버에서 삭제하여, 스토리지를 절약할 수 있습니다.",
			"adminInfo": "관리자 정보",
			"adminInfo_description": "문의 접수를 위해 사용되는 관리자 정보를 설정합니다.",
			"adminInfo_mustBeFilled": "오픈 서버 혹은 연합이 켜져 있는 경우 반드시 입력해야 합니다.",
			"followingSettingsAreRecommended": "아래의 설정이 권장됩니다.",
			"applyTheseSettings": "이 설정을 적용",
			"skipSettings": "설정 건너뛰기",
			"settingsCompleted": "설정이 완료됐습니다!",
			"settingsCompleted_description": "수고하셨습니다. 준비를 마쳤으므로 바로 서버의 이용을 시작하실 수 있습니다.",
			"settingsCompleted_description2": "상세한 서버 설정은 '제어판'에서 하실 수 있습니다.",
			"donationRequest": "기부 요청",
			"_donationRequest": {
				"text1": "Misskey는 자원봉사자들에 의해 개발되는 무료 소프트웨어입니다.",
				"text2": "앞으로도 계속해서 개발을 할 수 있도록 괜찮으시다면 부디 기부를 부탁드립니다.",
				"text3": "지원자 대상 특전도 있습니다!"
			}
		},
		"_uploader": {
			"editImage": "이미지 편집",
			"compressedToX": "{x}로 압축",
			"savedXPercent": "{x}% 절약",
			"abortConfirm": "업로드되지 않은 파일이 있습니다만, 그만 두시겠습니까?",
			"doneConfirm": "업로드되지 않은 파일이 있습니다만, 완료하시겠습니까?",
			"maxFileSizeIsX": "업로드 가능한 최대 파일 크기는 {x}입니다.",
			"allowedTypes": "업로드 가능한 파일 유형",
			"tip": "파일은 아직 업로드되지 않았습니다. 이 다이얼로그에서 업로드 전의 확인, 이름 바꾸기, 압축, 자르기 등을 하실 수 있습니다. 준비가 되셨다면 '업로드' 버튼을 클릭해 업로드를 시작하실 수 있습니다."
		},
		"_clientPerformanceIssueTip": {
			"title": "배터리 소비가 심하다고 생각되시면",
			"makeSureDisabledAdBlocker": "광고 차단을 비활성화해 주십시오.",
			"makeSureDisabledAdBlocker_description": "광고 차단은 성능에 영향을 미칠 수 있습니다. OS의 기능이나 브라우저의 기능, 애드온 등으로 광고 차단이 활성화돼있지 않은지 확인해 주십시오.",
			"makeSureDisabledCustomCss": "커스텀 CSS를 무효로 해주십시오.",
			"makeSureDisabledCustomCss_description": "스타일을 덮어쓰기하면 성능에 영향을 미칠 수 있습니다. 커스텀 CSS나 스타일을 덮어쓰기하는 확장 기능이 유효로 돼있는지 확인해주십시오.",
			"makeSureDisabledAddons": "확장 기능을 비활성화해 주십시오.",
			"makeSureDisabledAddons_description": "일부 확장 기능은 클라이언트의 동작에 간섭해 성능에 영향을 미칠 수 있습니다. 브라우저의 확장 기능을 비활성화해 개선할지 확인해주십시오."
		},
		"_clip": {
			"tip": "클립은 노트를 정리할 수 있는 기능입니다."
		},
		"_userLists": {
			"tip": "임의의 유저가 포함된 리스트를 작성할 수 있습니다. 작성한 리스트는 타임라인으로 표시가 가능합니다."
		},
		"watermark": "워터마크",
		"defaultPreset": "기본 프리셋",
		"_watermarkEditor": {
			"tip": "이미지에 크레딧 정보 등의 워터마크를 추가할 수 있습니다.",
			"quitWithoutSaveConfirm": "보존하지 않고 종료하시겠습니까?",
			"driveFileTypeWarn": "이 파이",
			"driveFileTypeWarnDescription": "이미지 파일을 선택해주십시오.",
			"title": "워터마크 편집",
			"cover": "전체에 붙이기",
			"repeat": "전면에 깔기",
			"preserveBoundingRect": "회전 시 빠져나오지 않도록 조정",
			"opacity": "불투명도",
			"scale": "크기",
			"text": "텍스트",
			"qr": "QR 코드",
			"position": "위치",
			"margin": "여백",
			"type": "종류",
			"image": "이미지",
			"advanced": "고급",
			"angle": "각도",
			"stripe": "줄무늬",
			"stripeWidth": "라인의 폭",
			"stripeFrequency": "라인의 수",
			"polkadot": "물방울 무늬",
			"checker": "체크 무늬",
			"polkadotMainDotOpacity": "주요 물방울의 불투명도",
			"polkadotMainDotRadius": "주요 물방울의 크기",
			"polkadotSubDotOpacity": "서브 물방울의 불투명도",
			"polkadotSubDotRadius": "서브 물방울의 크기",
			"polkadotSubDotDivisions": "서브 물방울의 수",
			"leaveBlankToAccountUrl": "빈칸일 경우 계정의 URL로 됩니다.",
			"failedToLoadImage": "이미지 로딩에 실패했습니다."
		},
		"_imageEffector": {
			"title": "이펙트",
			"addEffect": "이펙트를 추가",
			"discardChangesConfirm": "변경을 취소하고 종료하시겠습니까?",
			"failedToLoadImage": "이미지 로딩에 실패했습니다.",
			"_fxs": {
				"chromaticAberration": "색수차",
				"glitch": "글리치",
				"mirror": "미러",
				"invert": "색 반전",
				"grayscale": "흑백",
				"blur": "흐림 효과",
				"pixelate": "모자이크",
				"vignette": "비네트 효과",
				"bloom": "번짐 효과",
				"colorAdjust": "색조 보정",
				"colorClamp": "색 압축",
				"colorClampAdvanced": "색 압축(고급)",
				"distort": "뒤틀림",
				"threshold": "이진화",
				"zoomLines": "집중선",
				"stripe": "줄무늬",
				"polkadot": "물방울 무늬",
				"checker": "체크 무늬",
				"blockNoise": "노이즈 방지",
				"tearing": "티어링",
				"fill": "채우기"
			},
			"_fxProps": {
				"angle": "각도",
				"scale": "크기",
				"size": "크기",
				"radius": "반지름",
				"samples": "샘플 수",
				"offset": "위치",
				"color": "색",
				"opacity": "불투명도",
				"additiveBlend": "추가 합성",
				"normalize": "노멀라이즈",
				"amount": "양",
				"lightness": "밝음",
				"contrast": "대비",
				"hue": "색조",
				"brightness": "밝기",
				"saturation": "채도",
				"max": "최대 값",
				"min": "최소 값",
				"direction": "방향",
				"phase": "위상",
				"frequency": "빈도",
				"strength": "강도",
				"glitchChannelShift": "글리치",
				"seed": "시드 값",
				"redComponent": "빨간색 요소",
				"greenComponent": "녹색 요소",
				"blueComponent": "파란색 요소",
				"threshold": "한계 값",
				"centerX": "X축 중심",
				"centerY": "Y축 중심",
				"density": "밀도",
				"zoomLinesOutlineThickness": "선 그림자의 굵기",
				"zoomLinesMaskSize": "중앙 값",
				"circle": "원형"
			}
		},
		"drafts": "초안",
		"_drafts": {
			"select": "초안 선택",
			"cannotCreateDraftAnymore": "초안 작성 가능 수를 초과했습니다.",
			"cannotCreateDraft": "이 내용으로는 초안을 작성할 수 없습니다. ",
			"delete": "초안 삭제\n",
			"deleteAreYouSure": "초안을 삭제하시겠습니까?",
			"noDrafts": "초안 없음\n",
			"replyTo": "{user}에 회신",
			"quoteOf": "{user} 노트에 인용",
			"postTo": "{channel}에 게시",
			"saveToDraft": "초안에 저장",
			"restoreFromDraft": "초안에서 복원\n",
			"restore": "복원",
			"listDrafts": "초안 목록",
			"schedule": "게시 예약",
			"listScheduledNotes": "예약 게시물 목록",
			"cancelSchedule": "예약 해제"
		},
		"qr": "QR 코드",
		"_qr": {
			"showTabTitle": "보기",
			"readTabTitle": "읽어들이기",
			"shareTitle": "{name} {acct}",
			"shareText": "Fediverse로 저를 팔로우해 주세요!",
			"chooseCamera": "카메라 선택",
			"cannotToggleFlash": "플래시 선택 불가",
			"turnOnFlash": "플래시 켜기",
			"turnOffFlash": "플래시 끄기",
			"startQr": "코드 리더 재개",
			"stopQr": "코드 리더 정지",
			"noQrCodeFound": "QR 코드를 찾을 수 없습니다.",
			"scanFile": "단말기의 이미지 스캔",
			"raw": "텍스트",
			"mfm": "MFM"
		},
		"sendPushNotificationReadMessageCaption": "기기의 전력 소비량이 증가할 수 있습니다."
	},
	"pl-PL": {
		"inMinutes": "minuta",
		"inDays": "dzień",
		"widgets": "Widżety",
		"presets": "Konfiguracja",
		"previewingThemeRestore": "Przywróć",
		"_imageEditing": {
			"_vars": {
				"filename": "Nazwa pliku"
			}
		},
		"_imageFrameEditor": {
			"header": "Nagłówek",
			"font": "Czcionka",
			"fontSerif": "Szeryfowa",
			"fontSansSerif": "Bezszeryfowa"
		},
		"_widgetOptions": {
			"height": "Wysokość",
			"_button": {
				"colored": "Kolorowe"
			},
			"_clock": {
				"size": "Rozmiar"
			},
			"_birthdayFollowings": {
				"period": "Czas trwania"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Widoczność",
				"menu_title": "Menu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Klip"
			}
		},
		"_watermarkEditor": {
			"opacity": "Przezroczystość",
			"scale": "Rozmiar",
			"text": "Tekst",
			"type": "Typ",
			"image": "Zdjęcia",
			"advanced": "Zaawansowane"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "Rozmiar",
				"size": "Rozmiar",
				"color": "Kolor",
				"opacity": "Przezroczystość",
				"lightness": "Rozjaśnij"
			}
		},
		"_qr": {
			"showTabTitle": "Wyświetlanie",
			"raw": "Tekst"
		},
		"sendPushNotificationReadMessageCaption": "Może wzrosnąć zużycie baterii urządzenia.",
		"gotInvalidResponseErrorDescription": "Wystąpił problem z Twoim połączeniem z Internetem, lub z serwerem. Spróbuj ponownie wkrótce."
	},
	"ru-RU": {
		"cancelFollowRequestConfirm": "Вы уверены, что хотите отменить запрос на подписку пользователю {name}?",
		"rejectFollowRequestConfirm": "Отклонить запрос на подписку от {name}?",
		"preprocessing": "Подготовка...",
		"uploadNFiles": "Загрузить {n} файл",
		"readAllChatMessages": "Отметить прочитанным",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "Включена функция \"{x}\". Отключить синхронизацию, чтобы переключать режим вручную?",
		"unselectFolder": "Снять выбор",
		"dropHereToUpload": "Переместите файл сюда",
		"addModerationNote": "Оставить заметку",
		"showMediaListByGridInWideArea": "Показывать медиа сеткой когда экран достаточно широкий",
		"newNote": "Новая заметка",
		"notificationSoundSettings": "Настройки звука уведомлений",
		"unsetMfa": "Сбросить МФА",
		"unsetMfaConfirm": "Вы точно хотите сбросить МФА?",
		"removeFromAntenna": "Убрать из этой антенны",
		"removeNoteFromAntennaConfirm": "Вы уверены, что хотите удалить эту заметку из {name}?",
		"disableShowingAnimatedImages_caption": "Если анимации всё равно не работают, проверьте настройки специальных возможностей и режимы экономии заряда в браузере или системе",
		"needToRestartServerToApply": "Для вступления изменений в силу необходимо перезапустить сервер.",
		"cannotUploadBecauseUnallowedFileType": "Формат файла не подходит",
		"pleaseAllowPushNotification": "Пожалуйста, разрешите уведомление в браузере от сайта",
		"browserPushNotificationDisabled": "Вы не дали разрешение на уведомления сайту",
		"browserPushNotificationDisabledDescription": "Разрешите уведомления в настройках браузера от {serverName}, чтобы включить PUSH уведомления",
		"cannotPreview": "Предварительный просмотр недоступен",
		"custom": "Пользовательские",
		"usersSearchNotAvailable": "Функция \"поиска пользователей\" отключена",
		"showRoleBadgesOfRemoteUsers": "Display the role badges assigned to remote users",
		"waitingForMailAuth": "Подтвердите вашу электронную почту",
		"inviteCodeCreator": "Создатель приглашения",
		"usedAt": "Использовано",
		"beSureToReadThisAsItIsImportant": "Это важно, поэтому, пожалуйста, прочтите это.",
		"iHaveReadXCarefullyAndAgree": "Я прочитал(а) и согласен(сна) с условиями \"{x}",
		"dialog": "Диалог",
		"forYou": "Для вас",
		"currentAnnouncements": "Текущие новости",
		"pastAnnouncements": "Предыдущие новости",
		"youHaveUnreadAnnouncements": "У вас есть непрочитанные уведомления",
		"useSecurityKey": "Используйте ключ безопасности или Passkey, следуя подсказкам браузера",
		"loadConversation": "Загрузить беседу",
		"verifiedLink": "Эта ссылка принадлежит пользователю",
		"notifyNotes": "Оповещать о публикациях",
		"unnotifyNotes": "Отписаться от сообщений",
		"notifyUsers": "Пользователи с включёнными уведомлениями о заметках",
		"authentication": "Аутентификация",
		"authenticationRequiredToContinue": "Пожалуйста, пройдите аутентификацию, чтобы продолжить",
		"dateAndTime": "Дата и время",
		"edited": "Изменено",
		"notificationRecieveConfig": "Настроить оповещения",
		"hideRepliesToOthersInTimeline": "Скрыть чужие ответы в ленте",
		"confirmShowRepliesAll": "Это нельзя будет отменить. Показать ответы от всех, на кого вы подписаны?",
		"confirmHideRepliesAll": "Это нельзя будет отменить. Скрыть ответы от всех, на кого вы подписаны?",
		"externalServices": "Интеграции",
		"repositoryUrlOrTarballRequired": "Если репозиторий закрыт, необходимо предоставить ссылку на tarball. Подробности см. в файле \".config/example.yml\"",
		"feedback": "Обратная связь",
		"feedbackUrl": "Ссылка для обратной связи",
		"impressum": "О владельце",
		"impressumUrl": "Ссылка на Impressum",
		"impressumDescription": "В некоторых странах, например в Германии, раскрытие информации о владельце (Impressum) необходимо законом для коммерческих сайтов.",
		"tosAndPrivacyPolicy": "Условия использования и политика конфиденциальности",
		"avatarDecorations": "Украшения для аватара",
		"detach": "Открепить",
		"detachAll": "Убрать всё",
		"showAvatarDecorations": "Показать украшения для аватара",
		"releaseToRefresh": "Отпустите, чтобы обновить",
		"refreshing": "Обновление...",
		"pullDownToRefresh": "Опустите что бы обновить",
		"emailVerificationFailedError": "Не смогли подтвердить почту. Вероятно, истек срок письма",
		"cwNotationRequired": "Если включена опция «Скрыть содержимое», необходимо написать аннотацию.",
		"reloadRequiredToApplySettings": "Для применения настроек необходима обновить страницу.",
		"overwriteContentConfirm": "Текущее содержимое будет перезаписано. Вы уверены?",
		"enableQuickAddMfmFunction": "Показывать расширенный выбор MFM",
		"bubbleGame": "BubbleGame",
		"sfx": "Звуковые эффекты",
		"soundWillBePlayed": "Будет воспроизведен звук",
		"showReplay": "Показать повтор",
		"replay": "Повтор",
		"replaying": "Показывается повтор",
		"endReplay": "Конец повтора",
		"copyReplayData": "Копировать данные повтора",
		"ranking": "Рейтинги",
		"backToTitle": "Вернуться к заголовку",
		"withSensitive": "Показывать заметки с NSFW контентом",
		"userSaysSomethingSensitive": "Заметка от {name} содержит NSFW контент",
		"loading": "Загрузка",
		"gameRetry": "Повторить попытку",
		"notUsePleaseLeaveBlank": "Если не используется, оставьте пустым",
		"useTotp": "Включить двухэтапную проверку",
		"useBackupCode": "Использовать резервные коды",
		"launchApp": "Запустить приложение",
		"noDescription": "Нет описания",
		"tryAgain": "Попробуйте еще раз позже",
		"confirmWhenRevealingSensitiveMedia": "Спрашивать перед открытием NSFW контента",
		"sensitiveMediaRevealConfirm": "Возможно, это NSFW контент. Показать?",
		"createdLists": "Созданные списки",
		"createdAntennas": "Созданные антенны",
		"fromX": "Из {x}",
		"genEmbedCode": "Сгенерировать код для ",
		"noteOfThisUser": "Список заметок этого пользователя",
		"clipNoteLimitExceeded": "К этому клипу больше нельзя добавить заметки",
		"performance": "Производительность",
		"modified": "Изменено",
		"discard": "Отменить",
		"thereAreNChanges": "Изменено: {n}",
		"signinWithPasskey": "Войдите в систему, используя свой пароль",
		"unknownWebAuthnKey": "Неизвестный ключ",
		"passkeyVerificationFailed": "Ошибка проверка ключа доступа ",
		"passkeyVerificationSucceededButPasswordlessLoginDisabled": "Проверка Passkey выполнена, но вход без пароля отключен",
		"target": "Цель",
		"testCaptchaWarning": "Эта тестовая CAPTCHA. <strong>Не используйте её!</strong>",
		"prohibitedWordsForNameOfUser": "Запрещенные слова (имя пользователя)",
		"prohibitedWordsForNameOfUserDescription": "Если имя пользователя содержит строку из этого списка, изменение имени пользователя будет запрещено. На пользователей с правами модератора это ограничение не распространяется. Имена пользователей также проверяются путём замены всех букв в нижнем регистре",
		"yourNameContainsProhibitedWords": "Имя, которое вы пытаетесь изменить, содержит запрещенную строку символов",
		"yourNameContainsProhibitedWordsDescription": "Имя содержит запрещённую строку символов. Если вы хотите использовать это имя, обратитесь к администратору сервера",
		"thisContentsAreMarkedAsSigninRequiredByAuthor": "Автор сообщения установил требование в виде авторизации для просмотра",
		"lockdown": "Доступ ограничен",
		"pleaseSelectAccount": "Выберите свой аккаунт",
		"availableRoles": "Доступные роли",
		"acknowledgeNotesAndEnable": "Включайте только после понимания мер предосторожности",
		"federationSpecified": "Сервер работает через белый список федерации. Связь с другими серверами ограничена",
		"federationDisabled": "Федерация отключена для этого сервера. Вы не можете взаимодействовать с пользователями на других серверах.",
		"draft": "Черновик",
		"draftsAndScheduledNotes": "Черновики и отложенные публикации",
		"confirmOnReact": "Подтверждать добавление реакции",
		"reactAreYouSure": "Добавить {emoji}?",
		"markAsSensitiveConfirm": "Отметить контент как NSFW?",
		"unmarkAsSensitiveConfirm": "Снять пометку о NSFW контенте?",
		"preferences": "Основное",
		"accessibility": "Специальные возможности",
		"preferencesProfile": "Настройки профиля",
		"copyPreferenceId": "Копировать ID настройки",
		"resetToDefaultValue": "Восстановить значения по умолчанию",
		"overrideByAccount": "Переопределить этим аккаунтом",
		"untitled": "Без названия",
		"noName": "Имя не указано",
		"skip": "Пропустить",
		"restore": "Восстановить",
		"syncBetweenDevices": "Синхронизировать между устройствами",
		"paste": "Вставить",
		"emojiPalette": "Палитра эмодзи",
		"textCount": "Количество символов",
		"chat": "Чат",
		"directMessage": "Личные сообщения",
		"directMessage_short": "Написать",
		"compress": "Сжатие",
		"right": "Справа",
		"bottom": "Снизу",
		"top": "Сверху",
		"embed": "Вложение",
		"readonly": "Только для чтения",
		"federationJobs": "Процессы федерации",
		"scrollToClose": "Пролистайте для закрытия",
		"advice": "Совет",
		"realtimeMode": "Режим реального времени",
		"turnItOn": "Включить",
		"turnItOff": "Выключить",
		"emojiMute": "Скрыть эмодзи",
		"emojiUnmute": "Показать эмодзи",
		"muteX": "Скрыть {x}",
		"unmuteX": "Показать {x}",
		"abort": "Отменить",
		"tip": "Советы и рекомендации",
		"redisplayAllTips": "Показывать все \"Советы и рекомендации\" снова",
		"hideAllTips": "Скрыть все \"Советы и рекомендации\"",
		"defaultImageCompressionLevel": "Уровень сжатия изображений по умолчанию",
		"defaultImageCompressionLevel_description": "Уровень ниже сохраняет качество лучше, но увеличивает размер файла.<br>Уровень выше уменьшает размер файла, но уменьшает качество картинки.",
		"defaultCompressionLevel": "Уровень сжатия по умолчанию",
		"defaultCompressionLevel_description": "Уровень сжатия ниже сохраняет качество лучше, но увеличивает размер файла.<br>Уровень сжатия выше уменьшает размер файла, но уменьшает качество.",
		"inMinutes": "мин",
		"inDays": "сут",
		"safeModeEnabled": "Безопасный режим включен",
		"pluginsAreDisabledBecauseSafeMode": "Все плагины выключены из-за безопасного режима",
		"customCssIsDisabledBecauseSafeMode": "Пользовательский CSS не применяется из-за безопасного режима.",
		"themeIsDefaultBecauseSafeMode": "Пока безопасный режим активен, тема по умолчанию будет использована. При выключении безопасного режима тема применится обратно.",
		"thankYouForTestingBeta": "Спасибо вам за помощь с тестированием бета-версии!",
		"createUserSpecifiedNote": "Создать заметку для этого пользователя",
		"schedulePost": "Запланировать заметку",
		"scheduleToPostOnX": "Запланировать заметку на {x}",
		"scheduledToPostOnX": "Заметка запланирована на {x}",
		"schedule": "Отложить",
		"scheduled": "Отложено",
		"widgets": "Виджеты",
		"deviceInfo": "Об устройстве",
		"deviceInfoDescription": "Эта информация может быть полезна при обращении в поддержку",
		"youAreAdmin": "Вы администратор",
		"frame": "Рамки",
		"presets": "Шаблоны",
		"zeroPadding": "Без отступов",
		"nothingToConfigure": "Нечего менять",
		"previewingThemeRestore": "Восстановить",
		"accessToken": "Токен доступа",
		"chooseEmojiPalette": "Выберите палитру эмодзи",
		"addToEmojiPalette": "Добавить к палитре эмодзи",
		"emojiPaletteAlreadyAddedConfirm": "Этот эмодзи уже есть в этой палитре. Хотите добавить его снова?",
		"append": "Добавить в конец",
		"prepend": "Добавить в начало",
		"pixelatedZoom": "Пиксельное масштабирование",
		"_imageEditing": {
			"_vars": {
				"caption": "Описание файла",
				"filename": "Имя файла",
				"filename_without_ext": "Имя файла без расширения",
				"year": "Год создания",
				"month": "Месяц создания",
				"day": "День создания",
				"hour": "Час создания",
				"minute": "Минуты создания",
				"second": "Секунды создания",
				"camera_model": "Модель камеры",
				"camera_lens_model": "Модель линзы",
				"camera_mm": "Фокусное расстояние",
				"camera_mm_35": "Фокусное расстояние (экв. 35 мм)",
				"camera_f": "Диафрагма",
				"camera_s": "Выдержка",
				"camera_iso": "ISO",
				"gps_lat": "Широта",
				"gps_long": "Долгота"
			}
		},
		"_imageFrameEditor": {
			"title": "Редактировать рамку",
			"header": "Заголовок",
			"footer": "Нижняя часть",
			"borderThickness": "Толщина рамки",
			"labelThickness": "Толщина границ",
			"withQrCode": "QR код",
			"backgroundColor": "Цвет фона",
			"textColor": "Цвет текста",
			"font": "Шрифт",
			"fontSerif": "Антиква (с засечками)",
			"fontSansSerif": "Гротеск (без засечек)",
			"quitWithoutSaveConfirm": "Выйти без сохранения?",
			"failedToLoadImage": "Не удалось загрузить изображение"
		},
		"_compression": {
			"_quality": {
				"high": "Высокое качество",
				"medium": "Среднее качество",
				"low": "Низкое качество"
			},
			"_size": {
				"large": "Крупный размер",
				"medium": "Средний размер",
				"small": "Маленький размер"
			}
		},
		"_order": {
			"newest": "Новейшие",
			"oldest": "Старейшие"
		},
		"_chat": {
			"messages": "Сообщения",
			"noMessagesYet": "Сообщений пока нет",
			"newMessage": "Новое сообщение",
			"individualChat": "Приватный чат",
			"individualChat_description": "Начать приватный чат с пользователем",
			"roomChat": "Комната",
			"roomChat_description": "Чат, в котором может быть несколько человек. Вы так же можете пригласить пользователей, которые выключили приватные чаты.",
			"createRoom": "Создать комнату",
			"inviteUserToChat": "Пригласите пользователей для того что бы начать беседу",
			"yourRooms": "Ваши комнаты",
			"joiningRooms": "Комнаты",
			"noInvitations": "Приглашений нет",
			"history": "История",
			"noRooms": "Комнат не найдено",
			"inviteUser": "Пригласить пользователей",
			"sentInvitations": "Отправленные приглашения",
			"join": "Войти",
			"ignore": "Проигнорировать",
			"leave": "Выйти из комнаты",
			"searchMessages": "Поиск сообщений",
			"newline": "Новая строка",
			"muteThisRoom": "Заглушить комнату",
			"deleteRoom": "Удалить комнату",
			"chatNotAvailableForThisAccountOrServer": "Личные сообщения выключены для этого аккаунта или на этом сервере.",
			"chatIsReadOnlyForThisAccountOrServer": "На этом сервере или для этого пользователя личные сообщения доступны только в режиме чтения. Вы не можете отправлять новые сообщения, создавать группы или присоединяться к ним.",
			"chatNotAvailableInOtherAccount": "Функция чата выключена для другого пользователя.",
			"cannotChatWithTheUser": "Невозможно начать чат с данным пользователем",
			"cannotChatWithTheUser_description": "Чат недоступен либо пользователь не включил функцию чата.",
			"youAreNotAMemberOfThisRoomButInvited": "Вы не являетесь участником этого чата, но вас в него пригласили. Пожалуйста, примите приглашение.",
			"doYouAcceptInvitation": "Принять приглашение?",
			"chatWithThisUser": "Открыть личные сообщения",
			"thisUserAllowsChatOnlyFromFollowers": "Пользователь принимает сообщения только от подписчиков.",
			"thisUserAllowsChatOnlyFromFollowing": "Пользователь принимает сообщения только от людей на которых они подписаны.",
			"thisUserAllowsChatOnlyFromMutualFollowing": "Пользователь принимает сообщения только от взаимных подписчиков.",
			"thisUserNotAllowedChatAnyone": "Пользователь не принимает личные сообщения.",
			"chatAllowedUsers": "Кому разрешить присылать личные сообщения",
			"chatAllowedUsers_note": "Вы можете общаться с теми кому вы уже отправили хоть одно сообщение вне зависимости от этой настройки.",
			"_chatAllowedUsers": {
				"everyone": "Всем",
				"followers": "Только подписчикам",
				"following": "Только тем на кого вы подписаны",
				"mutual": "Только взаимным подписчикам",
				"none": "Никому"
			}
		},
		"_emojiPalette": {
			"palettes": "Палитры",
			"enableSyncBetweenDevicesForPalettes": "Включить синхронизацию палитр эмодзи между устройствами",
			"paletteForMain": "Основная палитра",
			"paletteForReaction": "Палитра реакций"
		},
		"_settings": {
			"api": "API",
			"serviceConnection": "Интеграция сервисов",
			"serviceConnectionBanner": "Настраивайте и управляйте токенами и вебхуками для интеграции с внешними приложениями или сервисами.",
			"accountData": "Данные аккаунта",
			"accountDataBanner": "Экспортируйте и импортируйте данные для управления своими данными.",
			"preferencesBanner": "Вы можете настроить общее поведение клиента по вашим предпочтениям",
			"timelineAndNote": "Лента и заметки",
			"makeEveryTextElementsSelectable": "Разрешить выбирать текст во всех элементах",
			"makeEveryTextElementsSelectable_description": "Включение этой настройки может снизить удобство использования в некоторых ситуациях.",
			"uiAnimations": "Анимации интерфейса",
			"ifOn": "Когда включено",
			"ifOff": "Когда выключено",
			"enableSyncThemesBetweenDevices": "Синхронизировать темы между устройствами",
			"enablePullToRefresh": "Потяните для обновления",
			"enablePullToRefresh_description": "Когда пользуетесь мышкой, потяните держа среднюю кнопку мыши (колёсико)",
			"contentsUpdateFrequency": "Частота получения данных",
			"contentsUpdateFrequency_description": "Чем больше значение тем больше обновляется контент, но производительность снижается и увеличивается трафик и потребление памяти.",
			"contentsUpdateFrequency_description2": "Когда режим реального времени включен, контент обновляется в реальном времени вне зависимости от этой настройки.",
			"showUrlPreview": "Показывать предпросмотр ссылок",
			"_chat": {
				"showSenderName": "Показывать имя отправителя",
				"sendOnEnter": "Использовать Enter для отправки"
			}
		},
		"_accountSettings": {
			"requireSigninToViewContentsDescription1": "Требовать входа в аккаунт для просмотра заметок и прочего вашего контента. Это не позволит ботам сканировать вашу информацию.",
			"notesHavePassedSpecifiedPeriod": "Заметки после указанной даты",
			"notesOlderThanSpecifiedDateAndTime": "Заметки до указанной даты"
		},
		"_abuseUserReport": {
			"resolve": "Решить",
			"accept": "Принять",
			"reject": "Отказать",
			"resolveTutorial": "Если жалоба выглядит достоверной, выберите \"Принять\" что пометить её как решённую.\nЕсли жалоба выглядит недостоверной, нажмите \"Отказать\" что бы проигнорировать её."
		},
		"_delivery": {
			"status": "Статус отправки",
			"resume": "Продолжить отправку",
			"_type": {
				"manuallySuspended": "Остановлено вручную"
			}
		},
		"_bubbleGame": {
			"_score": {
				"score": "Счёт",
				"scoreYen": "Иен заработано",
				"highScore": "Рекорд",
				"maxChain": "Максимальное комбо",
				"yen": "{yen} иен",
				"estimatedQty": "{qty} объектов",
				"scoreSweets": "{onigiriQtyWithUnit} онигири"
			},
			"_howToPlay": {
				"section1": "Выберите позицию и отпустите объект.",
				"section2": "Когда два объекта одинакового типа соприкасаются, они превращаются в другой объект и вы получаете очки.",
				"section3": "Игра заканчивается, когда коробка переполняется. Старайтесь набрать больший счёт объединяя объекты, не давай коробке переполниться!"
			}
		},
		"_initialAccountSetting": {
			"letsFillYourProfile": "Для начала, давайте создадим ваш профиль.",
			"theseSettingsCanEditLater": "Вы всегда сможете поменять эти настройки позже.",
			"youCanEditMoreSettingsInSettingsPageLater": "Есть ещё много настроек на странице \"Настройки\". Не забудьте заглянуть туда позже.",
			"followUsers": "Попробуйте подписаться на людей которые вас интересуют, что бы составить вашу ленту.",
			"pushNotificationDescription": "Включение уведомлений позволит вам получать уведомления от {name} напрямую на ваше устройство.",
			"haveFun": "Наслаждайтесь {name}!",
			"youCanContinueTutorial": "Вы можете продолжить туториал по тому как пользоваться {name} (Misskey), или вы можете сразу перейти к его использованию.",
			"laterAreYouSure": "Точно настроить профиль позже?"
		},
		"_initialTutorial": {
			"title": "Туториал",
			"wellDone": "Отлично!",
			"skipAreYouSure": "Покинуть Туториал?",
			"_landing": {
				"title": "Добро пожаловать в Туториал",
				"description": "Здесь вы можете изучить основы пользования Misskey и его особенностями."
			},
			"_note": {
				"title": "Что такое заметка?",
				"reply": "Нажмите на кнопку для того что бы ответить на сообщение. Так же можно ответить на ответ, продолжая дискуссию.",
				"renote": "Вы можете поделиться этой заметкой в своей ленте. Вы так же можете процитировать её в ваших комментариях.",
				"reaction": "Вы можете ставить реакции на заметки. Подробнее на следующей странице.",
				"menu": "Вы можете посмотреть данные о заметке, копировать ссылки и выполнять прочие действия."
			},
			"_reaction": {
				"title": "Что такое реакции?",
				"description": "На заметки можно ставить разные реакции. Реакции позволяют вам передавать такие нюансы, которые не передать простым \"лайком\"",
				"letsTryReacting": "Реакцию можно поставить нажав кнопку \"+\" на заметке. Попробуйте поставить реакцию на эту заметку!",
				"reactNotification": "Вы получите уведомление в реальном времени когда кто-то поставит реакцию на вашу заметку.",
				"reactDone": "Вы можете убрать поставленную реакцию нажав на кнопку \"-\"."
			},
			"_timeline": {
				"title": "Концепция Лент",
				"description1": "Misskey предоставляет несколько лент в зависимости от того как вы им пользуетесь (некоторые могут быть недоступны в зависимости от правил сервера).",
				"home": "Вы можете смотреть заметки от пользователей на которых вы подписаны.",
				"local": "Вы можете смотреть заметки от всех пользователей на сервере.",
				"social": "Посты из домашней и локальной ленты будут показаны тут.",
				"global": "Вы можете смотреть заметки со всех присоединённых серверов тут.",
				"description2": "Вы можете переключаться между лентами вверху в любое время.",
				"description3": "Так же есть списковые ленты и ленты каналов. Для подробностей, загляните в {link}."
			},
			"_postNote": {
				"title": "Настройки выкладывания заметки",
				"description1": "Когда вы публикуете заметку на Misskey, вы можете изменить некоторые настройки. Окно написания заметки выглядит вот так.",
				"_visibility": {
					"description": "Вы можете ограничить кто может увидеть вашу заметку.",
					"home": "Видно только в домашней ленте. Пользователи посещающие ваш профиль, через подписки, и через репосты, могут видеть их.",
					"followers": "Видно только подписчикам. Только подписчики могут видеть эту заметку и никто больше, и его нельзя репостить.",
					"direct": "Видно только выбранным пользователям, и получатели получат уведомление. Может быть использовано как альтернатива личным сообщениям.",
					"doNotSendConfidencialOnDirect1": "Будьте осторожны с отправкой конфиденциальной информации!",
					"localOnly": "Заметки с этим флагом не будут передаваться присоединённым серверам. Пользователи на других серверах не смогут увидеть её вне зависимости от настроек выше."
				},
				"_cw": {
					"title": "Спойлер"
				}
			},
			"_done": {
				"title": "Вы прошли туториал! 🎉",
				"description": "Вещи показанные тут это лишь малая часть. Для более детального понимания Misskey загляните в {link}."
			}
		},
		"_achievements": {
			"_types": {
				"_smashTestNotificationButton": {
					"title": "Избыточное тестирование",
					"description": "Вызовите тестовое уведомление много раз за очень короткий период времени"
				},
				"_tutorialCompleted": {
					"title": "Диплом начального курса Misskey",
					"description": "Закончите туториал"
				},
				"_bubbleGameExplodingHead": {
					"title": "🤯",
					"description": "Самый большой объект в Bubble game"
				},
				"_bubbleGameDoubleExplodingHead": {
					"title": "Двойной🤯",
					"description": "Два самых больших объекта в Bubble game одновременно!"
				}
			}
		},
		"_role": {
			"_options": {
				"chatAvailability": "Чаты"
			}
		},
		"_emailUnavailable": {
			"banned": "Этот адрес почты недоступен"
		},
		"_sfx": {
			"chatMessage": "Открыть личные сообщения"
		},
		"_permissions": {
			"write:admin:send-email": "Отправить письмо",
			"write:admin:emoji": "Управлять эмодзи",
			"read:admin:emoji": "Просматривать эмодзи",
			"read:chat": "Читать чаты"
		},
		"_widgets": {
			"chat": "Открыть личные сообщения"
		},
		"_widgetOptions": {
			"height": "Высота",
			"_button": {
				"colored": "Выделена цветом"
			},
			"_clock": {
				"size": "Размер"
			},
			"_birthdayFollowings": {
				"period": "Длительность"
			}
		},
		"_postForm": {
			"_howToUse": {
				"toolbar_description": "Вы можете прикрепить файл или голосование, добавить примечание или хэштег, и вставить эмодзи или упоминание",
				"visibility_title": "Видимость",
				"menu_title": "Меню"
			}
		},
		"_notification": {
			"chatRoomInvitationReceived": "Вас пригласили в чат",
			"_types": {
				"chatRoomInvitationReceived": "Пригласили в чат"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Подборка",
				"chat": "Открыть личные сообщения"
			}
		},
		"_abuseReport": {
			"_notificationRecipient": {
				"_recipientType": {
					"_captions": {
						"mail": "Уведомлять модераторов по почте (только при поступлении жалоб)"
					}
				}
			}
		},
		"_moderationLogTypes": {
			"deleteChatRoom": "Удалить чат"
		},
		"_customEmojisManager": {
			"_gridCommon": {
				"copySelectionRows": "Скопировать выбранную строку",
				"copySelectionRanges": "Скопировать выбранное",
				"deleteSelectionRows": "Удалить выбранные строки",
				"deleteSelectionRanges": "Удалить строки в выделении",
				"searchSettings": "Параметры поиска",
				"searchSettingCaption": "Задать подробные критерии поиска",
				"searchLimit": "Лимит поиска",
				"sortOrder": "Порядок сортировки",
				"registrationLogs": "Журнал регистрации",
				"registrationLogsCaption": "Журнал будет показан при изменении или удалении эмодзи. Он будет очищен при их изменении или удалении, перемещении на новую страницу или обновлении страницы.",
				"alertEmojisRegisterFailedDescription": "Не удалось обновить или удалить эмодзи. Посмотрите журнал регистрации для подробностей"
			},
			"_logs": {
				"showSuccessLogSwitch": "Показывать журнал удачных изменений",
				"failureLogNothing": "Журнал ошибок пуст",
				"logNothing": "Журнал пуст"
			},
			"_remote": {
				"selectionRowDetail": "Информация о выбранных строках",
				"importSelectionRows": "Импортировать выбранные строки",
				"importSelectionRangesRows": "Импортировать строки в выделении",
				"importEmojisButton": "Импортировать выбранные эмодзи",
				"confirmImportEmojisTitle": "Импортировать эмодзи",
				"confirmImportEmojisDescription": "Импортировать {count} эмодзи с внешнего сервера. Пожалуйста, обратите внимание на их лицензию. Продолжить?"
			},
			"_local": {
				"tabTitleList": "Зарегистрированные эмодзи",
				"tabTitleRegister": "Регистрация эмодзи",
				"_list": {
					"emojisNothing": "Зарегистрированных эмодзи нет.",
					"markAsDeleteTargetRows": "Пометить выбранные строки для удаления",
					"markAsDeleteTargetRanges": "Пометить строки в выделении для удаления",
					"alertUpdateEmojisNothingDescription": "Никакие эмодзи не были изменены",
					"alertDeleteEmojisNothingDescription": "Никакие эмодзи не были удалеы",
					"confirmMovePage": "Перенести страницу?"
				}
			}
		},
		"_clientPerformanceIssueTip": {
			"makeSureDisabledCustomCss": "Выключить пользовательский CSS",
			"makeSureDisabledCustomCss_description": "Пользовательские стили CSS могут повлиять на производительность. Пожалуйста, убедитесь что пользовательский CSS или браузерные расширения изменяющие CSS не включены."
		},
		"_watermarkEditor": {
			"opacity": "Непрозрачность",
			"scale": "Размер",
			"text": "Текст",
			"position": "Позиция",
			"type": "Тип",
			"image": "Изображения",
			"advanced": "Для продвинутых",
			"angle": "Угол",
			"failedToLoadImage": "Не удалось загрузить изображение"
		},
		"_imageEffector": {
			"failedToLoadImage": "Не удалось загрузить изображение",
			"_fxProps": {
				"angle": "Угол",
				"scale": "Размер",
				"size": "Размер",
				"offset": "Позиция",
				"color": "Цвет",
				"opacity": "Непрозрачность",
				"lightness": "Осветление"
			}
		},
		"drafts": "Черновик",
		"_drafts": {
			"restore": "Восстановить"
		},
		"_qr": {
			"showTabTitle": "Отображение",
			"scanFile": "Отсканировать изображение с устройства",
			"raw": "Текст",
			"mfm": "MFM"
		},
		"sendPushNotificationReadMessageCaption": "Расход заряда батареи может увеличиться."
	},
	"sk-SK": {
		"inMinutes": "min",
		"inDays": "dní",
		"widgets": "Widgety",
		"previewingThemeRestore": "Obnoviť",
		"_imageEditing": {
			"_vars": {
				"filename": "Názov súboru"
			}
		},
		"_imageFrameEditor": {
			"header": "Hlavička",
			"font": "Písmo",
			"fontSerif": "Pätkové",
			"fontSansSerif": "Bezpätkové"
		},
		"_widgetOptions": {
			"height": "Výška",
			"_button": {
				"colored": "Farebné"
			},
			"_clock": {
				"size": "Veľkosť"
			},
			"_birthdayFollowings": {
				"period": "Trvanie"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Viditeľnosť",
				"menu_title": "Menu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Klip"
			}
		},
		"_watermarkEditor": {
			"opacity": "Priehľadnosť",
			"scale": "Veľkosť",
			"text": "Text",
			"type": "Typ",
			"image": "Obrázky",
			"advanced": "Rozšírené"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "Veľkosť",
				"size": "Veľkosť",
				"color": "Farba",
				"opacity": "Priehľadnosť",
				"lightness": "Zosvetliť"
			}
		},
		"_qr": {
			"showTabTitle": "Zobraziť",
			"raw": "Text"
		},
		"sendPushNotificationReadMessageCaption": "Môže to zvýšiť spotrebu batérie zariadenia."
	},
	"uk-UA": {
		"reset": "Скинути",
		"initialPasswordForSetup": "Початковий пароль для налаштування",
		"initialPasswordIsIncorrect": "Початковий пароль для налаштування неправильний",
		"initialPasswordForSetupDescription": "Використайте пароль, вказаний у конфігураційному файлі, якщо ви встановлювали Misskey власноруч.\nЯкщо використовуєте сервіси хостингу Misskey, використайте наданий пароль.\nЯкщо ви не маєте паролю, лишіть порожнім щоб продовжити. ",
		"copyRemoteLink": "Копіювати віддалене посилання",
		"copyLinkRenote": "Копіювати посилання на поширення",
		"copyFolderId": "Копіювати ID теки",
		"copyProfileUrl": "Копіювати URL профілю",
		"searchThisUsersNotes": "Пошук нотаток користувача",
		"cancelFollowRequestConfirm": "Ви впевнені, що хочете скасувати запит на підписку до {name}?",
		"rejectFollowRequestConfirm": "Ви впевнені, що хочете відхилити запит на підписку від {name}?",
		"renotedToX": "Поширено до {name}",
		"inChannelRenote": "Поширено у канал",
		"inChannelQuote": "Цитата в каналі",
		"renoteToChannel": "Поширити в канал",
		"renoteToOtherChannel": "Поширити в інший канал",
		"emojiPicker": "Вибір реакції",
		"pinnedEmojisForReactionSettingDescription": "Виберіть емодзі, які будуть закріплені й зображатимуться під час реакції",
		"pinnedEmojisSettingDescription": "Виберіть емодзі, які будуть закріплені й зображатимуться під час перегляду вибору емодзі",
		"emojiPickerDisplay": "Зображення вибору емодзі",
		"overwriteFromPinnedEmojisForReaction": "Перевизначити налаштування реакцій",
		"overwriteFromPinnedEmojis": "Перевизначити загальні налаштування",
		"deleteFile": "Видалити файл",
		"renoteMute": "Приховати поширення",
		"renoteUnmute": "Показувати поширення",
		"editAntenna": "Редагувати антену",
		"createAntenna": "Створити антену",
		"youCanCleanRemoteFilesCache": "Ви можете очистити кеш, натиснувши кнопку 🗑️ у вікні керування файлами.",
		"cacheRemoteSensitiveFiles": "Кешувати чутливі віддалені файли",
		"cacheRemoteSensitiveFilesDescription": "Ви можете очистити кеш, натиснувши кнопку 🗑️ у вікні керування файлами.",
		"reloadAccountsList": "Оновити список акаунтів",
		"continueOnRemote": "Продовжити на віддаленому сервері",
		"chooseServerOnMisskeyHub": "Вибрати сервер із Misskey Hub",
		"specifyServerHost": "Вказати хост сервера вручну",
		"inputHostName": "Введіть домен",
		"selectSelf": "Вибрати себе",
		"silenceThisInstance": "Обмежити цей інстанс",
		"mediaSilenceThisInstance": "Обмежити медіа з цього сервера",
		"softwareName": "Програмне забезпечення",
		"silencedInstances": "Обмежені інстанси",
		"silencedInstancesDescription": "Вкажіть імена хостів серверів, які потрібно обмежити, кожен з нового рядка. Усі облікові записи з указаних серверів вважатимуться обмеженими: вони зможуть лише надсилати запити на підписку та не зможуть згадувати локальні облікові записи, якщо ті на них не підписані. Це не вплине на заблоковані сервери.",
		"mediaSilencedInstances": "Сервери з обмеженими медіа",
		"mediaSilencedInstancesDescription": "Вкажіть імена хостів серверів, для яких потрібно обмежити медіа, кожен з нового рядка. Усі облікові записи з указаних серверів вважатимуться чутливими, і вони не зможуть використовувати користувацькі емодзі. Це не вплине на заблоковані сервери.",
		"federationAllowedHosts": "Сервери, що підтримують федерацію",
		"federationAllowedHostsDescription": "Вкажіть імена хостів серверів, з якими потрібно дозволити федерацію, кожне з нового рядка.",
		"preprocessing": "Підготовка",
		"areYouSure": "Ви впевнені?",
		"uploadNFiles": "Завантажити {n} файлів",
		"readAllChatMessages": "Позначити всі повідомлення як прочитані",
		"startChat": "Почати чат",
		"agree": "Гаразд",
		"basicNotesBeforeCreateAccount": "Важливі нотатки",
		"termsOfService": "Умови використання",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "Увімкнено «{x}». Бажаєте вимкнути синхронізацію та перемикати режими вручну?\n",
		"unselectFolder": "Скасувати вибір теки",
		"fileNotSelected": "Файл не вибрано",
		"folder": "Тека",
		"showFile": "Показати файл",
		"dropHereToUpload": "Перетягніть файли сюди, щоб завантажити",
		"displayOfSensitiveMedia": "Показ чутливого медіа",
		"mcaptcha": "MCaptcha",
		"enableMcaptcha": "Увімкнути MCaptcha",
		"mcaptchaInstanceUrl": "Посилання на сервер MCaptcha",
		"antennaExcludeBots": "Виключити облікові записи ботів",
		"excludeNotesInSensitiveChannel": "Виключати нотатки з чутливих каналів",
		"setupOf2fa": "Налаштувати двофакторну автентифікацію",
		"totpDescription": "Використовуйте застосунок-автентифікатор для введення одноразових паролів",
		"moderationNote": "Модераторська нотатка",
		"moderationNoteDescription": "Ви можете додати нотатки, які будуть доступні лише модераторам.\n",
		"addModerationNote": "Додати модераторську нотатку",
		"moderationLogs": "Журнали модерації",
		"securityKeyAndPasskey": "Ключі безпеки та ключі доступу",
		"lastUsedAt": "Востаннє використано: {t}",
		"passwordLessLoginDescription": "Дозволяє вхід без пароля лише за допомогою ключа безпеки або ключа доступу",
		"attachAsFileQuestion": "Текст у буфері обміну довгий. Хочете прикріпити його як текстовий файл?",
		"signinOrContinueOnRemote": "Щоб продовжити, потрібно перейти на свій сервер або зареєструватися / увійти на цей сервер.",
		"emojiStyle": "Стиль емодзі",
		"menuStyle": "Стиль меню",
		"style": "Стиль",
		"drawer": "Панель",
		"popup": "Спливаючі вікна",
		"showNoteActionsOnlyHover": "Показувати дії з нотаткою лише при наведенні",
		"showReactionsCount": "Показувати кількість реакцій у нотатках",
		"mediaListWithOneImageAppearance": "Висота списків медіа лише з одним зображенням",
		"limitTo": "Обмежити до {x}",
		"showMediaListByGridInWideArea": "Відображати список медіа у вигляді сітки, коли екран достатньо широкий",
		"s3ForcePathStyleDesc": "Якщо увімкнено s3ForcePathStyle, назва бакету має бути включена до шляху URL, а не до імені хосту URL. Можливо, вам потрібно ввімкнути це налаштування під час використання таких сервісів, як власний екземпляр Minio.",
		"showFixedPostFormInChannel": "Відображати форму публікації вгорі стрічки (Канали)",
		"withRepliesByDefaultForNewlyFollowed": "Типово включати відповіді нових користувачів, на яких ви підписалися, до стрічки",
		"newNote": "Нова нотатка",
		"notificationSoundSettings": "Вибрати звук сповіщення",
		"notUseSound": "Вимкнути звук",
		"useSoundOnlyWhenActive": "Відтворювати звуки лише коли Misskey активний",
		"renoteDetails": "Деталі поширення",
		"uiInspector": "Інспектор UI",
		"uiInspectorDescription": "Ви можете переглянути список серверних компонентів інтерфейсу в памʼяті. Компонент інтерфейсу буде згенеровано функцією Ui:C:.",
		"unsetMfa": "Скинути двофакторну аутентифікацію",
		"unsetMfaConfirm": "Ви впевнені, що бажаєте скинути двофакторну аутентифікацію?",
		"unsetUserAvatarConfirm": " Ви впевнені, що хочете прибрати аватар?",
		"unsetUserBannerConfirm": "Ви впевнені, що хочете прибрати банер?",
		"tokenRevoked": "Недійсний токен",
		"tokenRevokedDescription": "Термін дії цього токена минув. Увійдіть знову.",
		"accountDeleted": "Акаунт видалено",
		"accountDeletedDescription": "Цей акаунт було видалено.",
		"rearrange": "Сортувати за",
		"adminPermission": "Права адміністратора",
		"wordMuteDescription": "Згортати нотатки, що містять указане слово або фразу. Згорнуті нотатки можна показати, натиснувши на них.",
		"hardWordMute": "Повне приховування слів",
		"showMutedWord": "Показати приховані слова",
		"hardWordMuteDescription": "Приховувати нотатки, що містять указане слово або фразу. На відміну від приховування слів, нотатку буде повністю приховано з перегляду.",
		"userSaysSomethingAbout": "{name} згадує «{word}»",
		"copiedToClipboard": "Скопійовано до буфера обміну",
		"theKeywordWhenSearchingForCustomEmoji": "Це ключове слово для пошуку користувацьких емодзі.",
		"reportAbuseRenote": "Поскаржитися на поширення",
		"removeFromAntenna": "Видалити з цієї антени",
		"removeNoteFromAntennaConfirm": "Ви впевнені, що бажаєте видалити цю нотатку від {name}?",
		"disableShowingAnimatedImages_caption": "Якщо анімовані зображення не відтворюються навіть коли це налаштування вимкнено, причиною можуть бути налаштування доступності браузера чи ОС, режим енергоощадження",
		"highlightSensitiveMedia": "Виділяти чутливі медіа",
		"experimental": "Експериментальні",
		"thisIsExperimentalFeature": "Це експериментальна функція. Її можливості можуть змінюватися, і вона може працювати не так, як очікується.",
		"needToRestartServerToApply": "Щоб застосувати зміну, потрібно перезапустити Misskey.",
		"hideOnlineStatusDescription": "Приховування вашого онлайн-статусу може обмежити зручність деяких функцій, зокрема пошуку.",
		"noInquiryUrlWarning": "URL для звернень не встановлено",
		"postToHashtag": "Опублікувати з цим хештегом",
		"customCssWarn": "Використовуйте це налаштування лише якщо розумієте, що воно робить. Неправильні значення можуть призвести до некоректної роботи клієнта.",
		"usernameInfo": "Ім’я, яке відрізняє ваш обліковий запис від інших на цьому сервері. Можна використовувати латинські літери (az, AZ), цифри (0~9) або підкреслення (_). Ім’я користувача не можна буде змінити пізніше.",
		"devMode": "Режим розробника",
		"breakFollowConfirm": "Справді видалити цього підписника?",
		"on": "Увімкнено",
		"off": "Вимкнено",
		"followingVisibility": "Видимість підписок",
		"followersVisibility": "Visibility of followers",
		"incorrectTotp": "Одноразовий пароль неправильний або його термін дії минув.",
		"useDrawerReactionPickerForMobile": "Показувати вибір реакцій як висувну панель на мобільних пристроях",
		"instanceDefaultThemeDescription": "Введіть код теми у форматі об’єкта.",
		"oneMonth": "1 місяць",
		"threeMonths": "3 months",
		"oneYear": "1 рік",
		"threeDays": "3 дні",
		"cropYes": "Crop",
		"cropNo": "Використати як є",
		"thereIsUnresolvedAbuseReportWarning": "Є нерозглянуті скарги.",
		"isSystemAccount": "Акаунт, створений і автоматично керований системою.",
		"numberOfPageCacheDescription": "Збільшення цього значення покращить зручність, але підвищить навантаження через більше використання пам’яті на пристрої користувача.",
		"logoutWillClearClientData": "Вихід з облікового запису видалить налаштування клієнта з браузера. Щоб відновити налаштування після повторного входу, потрібно увімкнути автоматичне резервне копіювання налаштувань.",
		"cannotUploadBecauseInappropriate": "Не вдалося завантажити цей файл, оскільки деякі його частини визначено як потенційно неприйнятні.",
		"cannotUploadBecauseExceedsFileSizeLimit": "Цей файл не можна завантажити, оскільки він перевищує обмеження розміру.",
		"cannotUploadBecauseUnallowedFileType": "Не вдалося завантажити файл через недозволений тип файлу.",
		"enableAutoSensitiveDescription": "Дозволяє, за можливості, автоматично виявляти й позначати чутливі медіа за допомогою машинного навчання. Навіть якщо цю опцію вимкнено, вона може бути увімкнена на рівні інстансу.",
		"activeEmailValidationDescription": "Увімкнути суворішу перевірку адрес електронної пошти, зокрема перевірку на тимчасові адреси та можливість фактичного зв’язку з ними. Якщо вимкнено, перевірятиметься лише формат адреси.",
		"pushNotificationAlreadySubscribed": "Push-сповіщення вже увімкнено",
		"pushNotificationNotSupported": "Ваш браузер або інстанс не підтримує push-сповіщення",
		"sendPushNotificationReadMessage": "Видаляти push-сповіщення після прочитання",
		"sendPushNotificationReadMessageCaption": "Це може збільшити споживання енергії вашим пристроєм.",
		"pleaseAllowPushNotification": "Увімкніть push-сповіщення у браузері",
		"browserPushNotificationDisabled": "Не вдалося отримати дозвіл на надсилання сповіщень",
		"browserPushNotificationDisabledDescription": "Немає дозволу на надсилання сповіщень від {serverName}. Дозвольте сповіщення в налаштуваннях браузера й спробуйте ще раз.",
		"windowMinimize": "Згорнути",
		"loggedInAsBot": "Зараз виконано вхід як бот",
		"cannotLoad": "Не вдалося завантажити",
		"cannotPreview": "Не вдалося переглянути",
		"numberOfProfileView": "Перегляди профілю",
		"neverShow": "Більше не показувати",
		"remindMeLater": "Можливо, пізніше",
		"didYouLikeMisskey": "Вам сподобався Misskey?",
		"pleaseDonate": "{host} використовує вільне програмне забезпечення Misskey. Ми будемо дуже вдячні за ваші донати, щоб розробка Misskey могла тривати!",
		"correspondingSourceIsAvailable": "Відповідний вихідний код доступний за посиланням: {anchor}",
		"noRole": "Роль не знайдено",
		"manageCustomEmojis": "Керування користувацькими емодзі",
		"manageAvatarDecorations": "Керувати прикрасами аватара",
		"youCannotCreateAnymore": "Ви досягли ліміту створення.",
		"cannotPerformTemporary": "Тимчасово недоступний",
		"cannotPerformTemporaryDescription": "Цю дію тимчасово неможливо виконати через перевищення ліміту виконання. Будь ласка, зачекайте трохи й спробуйте ще раз.",
		"invalidParamError": "Неправильні параметри",
		"invalidParamErrorDescription": "Параметри запиту неправильні. Зазвичай це спричинено помилкою, але також може бути пов’язано з перевищенням обмежень розміру введених даних або подібними причинами.",
		"permissionDeniedError": "Операцію заборонено",
		"permissionDeniedErrorDescription": "Цей обліковий запис не має дозволу на виконання цієї дії.",
		"preset": "Пресет",
		"selectFromPresets": "Вибрати з пресетів",
		"custom": "Користувацькі",
		"gotInvalidResponseError": "Неправильна відповідь сервера",
		"gotInvalidResponseErrorDescription": "Сервер може бути недоступний або перебувати на технічному обслуговуванні. Будь ласка, спробуйте пізніше.",
		"thisPostMayBeAnnoying": "Ця нотатка може дратувати інших.",
		"thisPostMayBeAnnoyingHome": "Опублікувати в домашній стрічці",
		"thisPostMayBeAnnoyingCancel": "Скасувати",
		"thisPostMayBeAnnoyingIgnore": "Усе одно опублікувати",
		"collapseRenotes": "Згортати поширення, які ви вже бачили",
		"collapseRenotesDescription": "Згортати нотатки, на які ви вже відреагували або які поширили раніше.",
		"internalServerError": "Внутрішня помилка сервера",
		"internalServerErrorDescription": "На сервері сталася неочікувана помилка.",
		"copyErrorInfo": "Скопіювати код помилки",
		"disableFederationConfirm": "Справді вимкнути федерацію?",
		"disableFederationConfirmWarn": "Навіть якщо федерацію вимкнено, дописи залишатимуться публічними, якщо не вказано інше. Зазвичай вам не потрібно цього робити.",
		"disableFederationOk": "Не федерується",
		"invitationRequiredToRegister": "Цей інстанс доступний лише за запрошенням. Щоб зареєструватися, потрібно ввести дійсний код запрошення.",
		"emailNotSupported": "Цей інстанс не підтримує надсилання електронних листів.",
		"postToTheChannel": "Опублікувати в каналі",
		"cannotBeChangedLater": "Це не можна буде змінити пізніше.",
		"reactionAcceptance": "Прийняття реакцій",
		"likeOnly": "Лише вподобання",
		"likeOnlyForRemote": "Усі — лише вподобання для віддалених інстансів",
		"nonSensitiveOnly": "Тільки нечутливий контент",
		"nonSensitiveOnlyForLocalLikeOnlyForRemote": "Тільки нечутливий контент (тільки віддалені вподобання)",
		"rolesAssignedToMe": "Ролі, призначені мені",
		"resetPasswordConfirm": "Справді скинути пароль?",
		"sensitiveWords": "Чутливі слова",
		"sensitiveWordsDescription": "Видимість усіх нотаток, що містять будь-яке з налаштованих слів, автоматично буде встановлено на «Домашня». Можна вказати кілька слів, розділяючи їх переносами рядка.",
		"sensitiveWordsDescription2": "Використання пробілів створює AND-вирази, а ключові слова, взяті в скісні риски, перетворюються на регулярний вираз.",
		"prohibitedWords": "Заборонені слова",
		"prohibitedWordsDescription": "Вмикає помилку під час спроби опублікувати нотатку, що містить налаштоване слово або слова. Можна вказати кілька слів, розділяючи їх новим рядком.",
		"prohibitedWordsDescription2": "Використання пробілів створює AND-вирази, а ключові слова, взяті в скісні риски, перетворюються на регулярний вираз.",
		"hiddenTags": "Приховані хештеги",
		"hiddenTagsDescription": "Виберіть теги, які не зображатимуться у списку трендів. Можна зареєструвати кілька тегів, розділяючи їх рядками.",
		"notesSearchNotAvailable": "Пошук нотаток недоступний.",
		"usersSearchNotAvailable": "Пошук користувачів недоступний.",
		"license": "Ліцензія",
		"unfavoriteConfirm": "Справді видалити з обраного?",
		"myClips": "Мої добірки",
		"drivecleaner": "Очищувач Диска\n",
		"retryAllQueuesNow": "Повторно запустити всі черги",
		"retryAllQueuesConfirmTitle": "Справді повторити все?",
		"retryAllQueuesConfirmText": "Це тимчасово збільшить навантаження на сервер.",
		"enableChartsForRemoteUser": "Створити графіки даних віддалених користувачів",
		"enableChartsForFederatedInstances": "Створити графіки даних віддалених інстансів",
		"enableStatsForFederatedInstances": "Отримувати статистику віддаленого сервера",
		"showClipButtonInNoteFooter": "Додати «Добірка» до меню дій нотатки",
		"reactionsDisplaySize": "Розмір відображення реакцій",
		"limitWidthOfReaction": "Обмежити максимальну ширину реакцій і показувати їх у зменшеному розмірі.",
		"noteIdOrUrl": "ID або URL нотатки",
		"video": "Відео",
		"videos": "Відео",
		"audio": "Аудіо",
		"audioFiles": "Аудіо",
		"dataSaver": "Заощадження трафіку",
		"accountMigration": "Міграція акаунту",
		"accountMoved": "Цей користувач перейшов на новий акаунт:",
		"accountMovedShort": "Цей акаунт було перенесено.",
		"operationForbidden": "Операцію заборонено",
		"forceShowAds": "Завжди показувати рекламу",
		"addMemo": "Додати пам'ятку",
		"editMemo": "Редагувати пам'ятку",
		"reactionsList": "Реакції",
		"renotesList": "Поширення",
		"notificationDisplay": "Сповіщення",
		"leftTop": "Ліворуч зверху",
		"rightTop": "Праворуч зверху",
		"leftBottom": "Ліворуч знизу",
		"rightBottom": "Праворуч знизу",
		"stackAxis": "Напрямок накладання",
		"vertical": "Вертикально",
		"position": "Позиція",
		"serverRules": "Правила сервера",
		"pleaseConfirmBelowBeforeSignup": "Щоб зареєструватися на цьому сервері, ви повинні переглянути та прийняти наведені нижче умови:",
		"pleaseAgreeAllToContinue": "Щоб продовжити, потрібно погодитися з усіма полями вище.\n\n",
		"continue": "Продовжити",
		"preservedUsernames": "Зарезервовані імена користувачів",
		"preservedUsernamesDescription": "Укажіть імена користувачів, які потрібно зарезервувати, розділяючи їх переносами рядка. Вони стануть недоступними під час звичайного створення облікового запису, але адміністратори зможуть використовувати їх для ручного створення облікових записів. Уже наявні облікові записи з такими іменами користувачів не будуть зачеплені.",
		"createNoteFromTheFile": "Створити нотатку з цього файла",
		"archive": "Архів",
		"archived": "Заархівовано",
		"unarchive": "Розархівувати",
		"channelArchiveConfirmTitle": "Справді архівувати {name}?",
		"channelArchiveConfirmDescription": "Архівований канал більше не відображатиметься у списку каналів або результатах пошуку. До нього також більше не можна буде додавати нові дописи.",
		"thisChannelArchived": "Цей канал заархівовано.",
		"displayOfNote": "Відображення нотаток",
		"initialAccountSetting": "Налаштування профілю",
		"preventAiLearning": "Відхилити використання в машинному навчанні (генеративному ШІ)",
		"preventAiLearningDescription": "Запит до пошукових роботів не використовувати опубліковані тексти, зображення тощо в наборах даних для машинного навчання (прогнозного / генеративного ШІ). Це досягається додаванням HTML-прапорця відповіді «noai» до відповідного вмісту. Однак повного запобігання за допомогою цього прапорця досягти неможливо, оскільки його можуть просто ігнорувати.",
		"options": "Опції",
		"specifyUser": "Вказаний користувач",
		"lookupConfirm": "Хочете дізнатись?",
		"openTagPageConfirm": "Хочете відкрити сторінку хештега?",
		"specifyHost": "Вказати хост",
		"failedToPreviewUrl": "Не вдалося переглянути",
		"update": "Оновити",
		"rolesThatCanBeUsedThisEmojiAsReaction": "Ролі, які можуть використовувати цей емодзі як реакцію",
		"rolesThatCanBeUsedThisEmojiAsReactionEmptyDescription": "Якщо ролі не вказано, будь-хто може використовувати цей емодзі як реакцію.",
		"rolesThatCanBeUsedThisEmojiAsReactionPublicRoleWarn": "Ці ролі мають бути публічними.",
		"cancelReactionConfirm": "Справді видалити вашу реакцію?",
		"changeReactionConfirm": "Справді змінити вашу реакцію?",
		"later": "Пізніше",
		"goToMisskey": "До Misskey",
		"additionalEmojiDictionary": "Додаткові словники емодзі",
		"installed": "Встановлено",
		"branding": "Брендинг",
		"enableServerMachineStats": "Публікувати статистику серверного обладнання",
		"enableIdenticonGeneration": "Увімкнути генерацію ідентиконів користувачів",
		"showRoleBadgesOfRemoteUsers": "Відображати значки ролей, призначені віддаленим користувачам",
		"turnOffToImprovePerformance": "Вимкнення цієї опції може підвищити продуктивність.",
		"createInviteCode": "Створити запрошення",
		"createWithOptions": "Створити з параметрами",
		"createCount": "Кількість запрошень",
		"inviteCodeCreated": "Запрошення створено",
		"inviteLimitExceeded": "Ви перевищили ліміт запрошень, які можете створити.",
		"createLimitRemaining": "Ліміт запрошень: залишилося {limit}",
		"inviteLimitResetCycle": "Цей ліміт буде скинуто до {limit} о {time}.",
		"expirationDate": "Дата закінчення терміну дії",
		"noExpirationDate": "Без закінчення терміну дії",
		"inviteCodeUsedAt": "Код запрошення використано о",
		"registeredUserUsingInviteCode": "Запрошення використав(-ла)",
		"waitingForMailAuth": "Очікується підтвердження електронної пошти",
		"inviteCodeCreator": "Запрошення створив(-ла)",
		"usedAt": "Використано",
		"unused": "Не використано",
		"used": "Використаний",
		"expired": "Термін дії минув",
		"doYouAgree": "Погоджуєтеся?",
		"beSureToReadThisAsItIsImportant": "Будь ласка, прочитайте цю важливу інформацію.",
		"iHaveReadXCarefullyAndAgree": "Я прочитав/прочитала текст «{x}» і погоджуюся.",
		"dialog": "Діалог",
		"forYou": "Для вас",
		"currentAnnouncements": "Поточні оголошення",
		"pastAnnouncements": "Минулі оголошення",
		"youHaveUnreadAnnouncements": "Є непрочитані оголошення.",
		"useSecurityKey": "Дотримуйтеся інструкцій вашого браузера або пристрою, щоб скористатися ключем безпеки або passkey.",
		"loadReplies": "Показати відповіді",
		"loadConversation": "Показати розмову",
		"pinnedList": "Закріплений список",
		"keepScreenOn": "Не вимикати екран",
		"verifiedLink": "Право власності на посилання підтверджено",
		"notifyNotes": "Сповіщати про нові нотатки",
		"unnotifyNotes": "Припинити сповіщати про нові нотатки",
		"notifyUsers": "Користувачі, які ввімкнули сповіщення про публікації",
		"authentication": "Автентикація",
		"authenticationRequiredToContinue": "Будь ласка, автентифікуйтеся, щоб продовжити",
		"dateAndTime": "Дата та час",
		"showRenotes": "Показати поширення",
		"edited": "Відредаговано",
		"notificationRecieveConfig": "Налаштування сповіщень",
		"mutualFollow": "Взаємна підписка",
		"followingOrFollower": "Підписки або підписники",
		"fileAttachedOnly": "Лише нотатки з файлами",
		"showRepliesToOthersInTimeline": "Показувати відповіді іншим у стрічці",
		"hideRepliesToOthersInTimeline": "Приховувати відповіді іншим зі стрічки",
		"showRepliesToOthersInTimelineAll": "Показувати відповіді іншим від усіх, на кого ви підписані, у стрічці",
		"hideRepliesToOthersInTimelineAll": "Приховувати відповіді іншим від усіх, на кого ви підписані, зі стрічки",
		"confirmShowRepliesAll": "Ви впевнені, що хочете показувати відповіді від усіх, на кого ви підписані, у своїй стрічці? Цю дію не можна скасувати.",
		"confirmHideRepliesAll": "Ви впевнені, що хочете приховувати відповіді від усіх, на кого ви підписані, у своїй стрічці? Цю дію не можна скасувати.",
		"externalServices": "Зовнішні сервіси",
		"sourceCodeIsNotYetProvided": "Вихідний код ще недоступний. Зверніться до адміністратора, щоб виправити цю проблему.",
		"repositoryUrl": "URL репозиторію",
		"repositoryUrlDescription": "Якщо ви використовуєте Misskey без змін у вихідному коді, введіть https://github.com/misskey-dev/misskey",
		"repositoryUrlOrTarballRequired": "Якщо ви не опублікували репозиторій, натомість потрібно надати tarball-архів. Докладніше див. у .config/example.yml.",
		"feedback": "Відгук",
		"feedbackUrl": "URL відгуків",
		"impressum": "Про власника",
		"impressumUrl": "Посилання власника",
		"impressumDescription": "У деяких країнах, наприклад у Німеччині, для комерційних сайтів юридично обов’язково вказувати контактну інформацію оператора сайту — вихідні дані.",
		"privacyPolicy": "Політика конфіденційності",
		"privacyPolicyUrl": "URL політики конфіденційності",
		"tosAndPrivacyPolicy": "Умови користування та політика конфіденційності",
		"avatarDecorations": "Прикраси аватара",
		"attach": "Прикріпити",
		"detach": "Відкріпити",
		"detachAll": "Видалити все",
		"angle": "Кут",
		"showAvatarDecorations": "Показувати прикраси аватара",
		"releaseToRefresh": "Відпустіть, щоб оновити",
		"refreshing": "Оновлення...",
		"pullDownToRefresh": "Потягніть вниз, щоб оновити",
		"useGroupedNotifications": "Показувати згруповані сповіщення",
		"emailVerificationFailedError": "Під час підтвердження адреси електронної пошти сталася помилка. Можливо, посилання застаріло.",
		"cwNotationRequired": "Якщо ввімкнено «Приховати вміст», потрібно додати опис.",
		"doReaction": "Додати реакцію",
		"code": "Код",
		"reloadRequiredToApplySettings": "Щоб застосувати налаштування, потрібно перезавантажити сторінку.",
		"remainingN": "Залишилося: {n}",
		"overwriteContentConfirm": "Ви впевнені, що хочете перезаписати поточний вміст?",
		"seasonalScreenEffect": "Сезонний ефект екрана",
		"decorate": "Прикрасити",
		"addMfmFunction": "Додати MFM",
		"enableQuickAddMfmFunction": "Показувати розширений вибір MFM",
		"bubbleGame": "Bubble Game",
		"sfx": "Звукові ефекти",
		"soundWillBePlayed": "Буде відтворено звук",
		"showReplay": "Переглянути повтор",
		"replay": "Повтор",
		"replaying": "Показ повтору",
		"endReplay": "Вийти з повтору",
		"copyReplayData": "Копіювати дані повтору",
		"ranking": "Рейтинг",
		"backToTitle": "Повернутися до заголовного екрана",
		"hemisphere": "Місце проживання",
		"withSensitive": "Включити дописи з чутливими файлами",
		"userSaysSomethingSensitive": "Нотатка від {name} містить чутливий вміст",
		"enableHorizontalSwipe": "Проведіть, щоб перемикати вкладки",
		"loading": "Завантаження",
		"surrender": "Скасувати",
		"gameRetry": "Спробувати знову",
		"notUsePleaseLeaveBlank": "Залиште порожнім, якщо не використовується",
		"useTotp": "Введіть одноразовий пароль",
		"useBackupCode": "Використати резервні коди",
		"launchApp": "Запуск додатку",
		"useNativeUIForVideoAudioPlayer": "Використовувати інтерфейс браузера під час відтворення відео й аудіо",
		"keepOriginalFilename": "Зберігати початкову назву файлу",
		"keepOriginalFilenameDescription": "Якщо вимкнути це налаштування, під час завантаження файлів їхні назви автоматично замінюватимуться випадковими рядками.",
		"noDescription": "Пояснення відсутнє",
		"alwaysConfirmFollow": "Завжди підтверджувати підписку",
		"inquiry": "Зв'язок",
		"tryAgain": "Повторіть спробу.",
		"confirmWhenRevealingSensitiveMedia": "Підтверджуйте під час показу чутливого медіа ",
		"sensitiveMediaRevealConfirm": "Це може бути чутливим медіа. Ви впевнені, що бажаєте побачити?",
		"createdLists": "Створені списки",
		"createdAntennas": "Створені антени",
		"fromX": "З {x}",
		"genEmbedCode": "Згенерувати код для",
		"noteOfThisUser": "Перелік нотаток цього користувача",
		"clipNoteLimitExceeded": "До цього кліпу більше не можна додавати нотатки.",
		"performance": "Продуктивність",
		"modified": "Змінено",
		"discard": "Відхилити",
		"thereAreNChanges": "Змінено: {n}",
		"signinWithPasskey": "Увійти, використовуючи Passkey",
		"unknownWebAuthnKey": "Невідомий Passkey",
		"passkeyVerificationFailed": "Помилка під час верифікації Passkey",
		"passkeyVerificationSucceededButPasswordlessLoginDisabled": "Верифікація Passkey пройшла успішно, але вхід без пароля вимкнено.",
		"messageToFollower": "Повідомлення підписникам",
		"target": "Ціль",
		"testCaptchaWarning": "Це тестова CAPTCHA. <strong>Не використовуйте її.</strong>",
		"prohibitedWordsForNameOfUser": "Заборонені слова (імʼя користувача)",
		"prohibitedWordsForNameOfUserDescription": "Якщо ім'я користувача має рядок з цього переліку, зміна імені користувача буде заборонено. На користувачів з правами модератору ця заборона не розповсюджується.",
		"yourNameContainsProhibitedWords": "Ваше ім'я має заборонені слова",
		"yourNameContainsProhibitedWordsDescription": "Якщо ви бажаєте використовувати це ім'я, зв'яжіться з адміністратором вашого сервера.",
		"thisContentsAreMarkedAsSigninRequiredByAuthor": "Автор встановив необхідність авторизації для перегляду",
		"lockdown": "Доступ обмежений",
		"pleaseSelectAccount": "Виберіть акаунт",
		"availableRoles": "Доступні ролі",
		"acknowledgeNotesAndEnable": "Ввімкніть після зрозуміння попереджень.",
		"federationSpecified": "Сервер працює через білий лист федерації. Зв'язок з іншими серверами обмежена.",
		"federationDisabled": "Федерація вимкнута для цього сервера. Ви не можете взаємодіяти з користувачами на інших серверах.",
		"draft": "Чернетка",
		"draftsAndScheduledNotes": "Чернетки й відкладені нотатки",
		"confirmOnReact": "Підтвердити додавання реакції",
		"reactAreYouSure": "Бажали б ви додати реакцію {emoji}?",
		"markAsSensitiveConfirm": "Чи бажаєте ви позначити цю медіа як чутливу?",
		"unmarkAsSensitiveConfirm": "Чи бажаєте ви видалити позначку чутливості цього медіа?",
		"preferences": "Налаштування",
		"accessibility": "Доступність",
		"preferencesProfile": "Налаштування профілю",
		"copyPreferenceId": "Скопіювати ID налаштування",
		"resetToDefaultValue": "Скинути налаштування до стандартних",
		"overrideByAccount": "Перевизначити цим обліковим записом",
		"untitled": "Без назви",
		"noName": "Ім'я не вказано",
		"skip": "Пропустити",
		"restore": "Відновити",
		"syncBetweenDevices": "Синхронізувати між пристроями",
		"preferenceSyncConflictTitle": "Налаштоване значення існує на сервері",
		"preferenceSyncConflictText": "У разі увімкнення синхронізації налаштувань їхні значення будуть збережені на сервер. Але на сервері вже є налаштування. Який набір налаштувань ви б бажали перезаписати?",
		"preferenceSyncConflictChoiceMerge": "З'єднати",
		"preferenceSyncConflictChoiceServer": "Налаштоване значення на сервері",
		"preferenceSyncConflictChoiceDevice": "Налаштоване значення на пристрої",
		"preferenceSyncConflictChoiceCancel": "Скасувати увімкнення синхронізації",
		"paste": "Вставити",
		"emojiPalette": "Палітра емодзі",
		"textCount": "Кількість символів",
		"chat": "Чат",
		"directMessage": "Чат із користувачем",
		"directMessage_short": "Повідомлення",
		"compress": "Стиснути",
		"right": "Праворуч",
		"bottom": "Зверху",
		"top": "Знизу",
		"embed": "Вбудувати",
		"readonly": "Лише для читання",
		"goToDeck": "Повернутися до Деки",
		"federationJobs": "Завдання федерації",
		"driveAboutTip": "У Диску відображатиметься список файлів, які ви раніше завантажили.<br>Ви можете повторно використовувати ці файли, прикріплюючи їх до нотаток, або завантажувати файли заздалегідь, щоб опублікувати їх пізніше.<br><b>Будьте обережні під час видалення файлу, адже він стане недоступним усюди, де використовувався (наприклад, у нотатках, сторінках, аватарах, банерах тощо).</b><br>Ви також можете створювати теки, щоб упорядкувати файли.",
		"scrollToClose": "Прокрутіть, щоб закрити",
		"advice": "Порада",
		"realtimeMode": "Режим реального часу",
		"turnItOn": "Увімкнути",
		"turnItOff": "Вимкнути",
		"emojiMute": "Приховати емодзі",
		"emojiUnmute": "Показувати емодзі",
		"muteX": "Приховати {x}",
		"unmuteX": "Показувати {x}",
		"abort": "Перервати",
		"tip": "Поради та підказки",
		"redisplayAllTips": "Знову показувати всі «Поради й підказки»",
		"hideAllTips": "Приховати всі «Поради й підказки»",
		"defaultImageCompressionLevel": "Рівень стиснення зображень по замовчуванню",
		"defaultImageCompressionLevel_description": "Нижчий рівень зберігає якість зображення, але збільшує розмір файлу.<br>Вищий рівень зменшує розмір файлу, але погіршує якість зображення.",
		"defaultCompressionLevel": "Рівень стиснення по замовчуванню",
		"defaultCompressionLevel_description": "Нижчий рівень стиснення зберігає якість, але збільшує розмір файлу.<br>Вищий рівень стиснення зменшує розмір файлу, але погіршує якість.",
		"inMinutes": "х",
		"inDays": "д",
		"safeModeEnabled": "Безпечний режим увімкнено",
		"pluginsAreDisabledBecauseSafeMode": "Усі плагіни вимкнено, оскільки ввімкнено безпечний режим.",
		"customCssIsDisabledBecauseSafeMode": "Користувацький CSS не застосовується, оскільки ввімкнено безпечний режим.",
		"themeIsDefaultBecauseSafeMode": "Поки активний безпечний режим, використовується типова тема. Вимкнення безпечного режиму скасує ці зміни.",
		"thankYouForTestingBeta": "Дякуємо, що допомагаєте нам тестувати бета-версію!",
		"createUserSpecifiedNote": "Створити особисту нотатку",
		"schedulePost": "Запланувати нотатку",
		"scheduleToPostOnX": "Заплановано створити нотатку на {x}",
		"scheduledToPostOnX": "Нотатку заплановано на {x}",
		"schedule": "Запланувати",
		"scheduled": "Заплановано",
		"widgets": "Віджети",
		"deviceInfo": "Відомості про пристрій",
		"deviceInfoDescription": "Під час технічного звернення додавання наведеної нижче інформації може допомогти розв’язати проблему.",
		"youAreAdmin": "Ви адмін",
		"frame": "Кадр",
		"presets": "Пресети",
		"zeroPadding": "Доповнення нулями",
		"nothingToConfigure": "Немає доступних параметрів для налаштування",
		"viewRenotedChannel": "Показувати канал поширення",
		"previewingTheme": "Попередній перегляд теми",
		"previewingThemeRestore": "Відновити",
		"accessToken": "Токен доступу",
		"chooseEmojiPalette": "Обрати палітру емодзі",
		"addToEmojiPalette": "Додати до палітри емодзі",
		"emojiPaletteAlreadyAddedConfirm": "Ця емодзі вже включена у цю палітру емодзі. Бажали б ви додати її ще раз?",
		"append": "Додати у кінець",
		"prepend": "Додати у початок",
		"urlPreviewSensitiveList": "Посилання для обмеження показу мініатюр",
		"urlPreviewSensitiveListDescription": "Використовуйте пробіл щоб зазначити умову AND, та перенесення на наступний ряд щоб зазначити умову OR. Закрийте текст використовуючи символ \"/\" для використання регулярних виразів. Якщо збіг знайдено, мініатюру буде сховано.",
		"pixelatedZoom": "Пікселізоване приближення",
		"_imageEditing": {
			"_vars": {
				"caption": "Опис файлу",
				"filename": "Ім'я файлу",
				"filename_without_ext": "Ім'я файлу без розширення",
				"year": "Рік створення",
				"month": "Місяць створення",
				"day": "День створення",
				"hour": "Година створення",
				"minute": "Хвилина створення",
				"second": "Секунда створення",
				"camera_model": "Модель камери",
				"camera_lens_model": "Модель лінзи",
				"camera_mm": "Фокусна відстань",
				"camera_mm_35": "Фокусна відстань (у 35 мм форматі)",
				"camera_f": "Діафрагма (f-число)",
				"camera_s": "Витримка",
				"camera_iso": "ISO",
				"gps_lat": "Широта",
				"gps_long": "Довгота"
			}
		},
		"_imageFrameEditor": {
			"title": "Редагувати рамку",
			"tip": "Ви можете декорувати зображення додаючи позначки, які мають кадри або метаданні.",
			"header": "Заголовок",
			"footer": "Нижня частина",
			"borderThickness": "Товщина рамки",
			"labelScale": "Розмір ",
			"centered": "Центрувати",
			"availableVariables": "Доступні змінні",
			"withQrCode": "QR-код",
			"backgroundColor": "Колір фону",
			"textColor": "Колір тексту",
			"font": "Шрифт",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans serif",
			"quitWithoutSaveConfirm": "Вийти без збереження?",
			"failedToLoadImage": "Не вдалося завантажити зображення"
		},
		"_compression": {
			"_quality": {
				"high": "Висока якість",
				"medium": "Середня якість",
				"low": "Низька якість"
			},
			"_size": {
				"large": "Великий розмір",
				"medium": "Середній розмір",
				"small": "Малий розмір"
			}
		},
		"_order": {
			"newest": "Найновіші спочатку",
			"oldest": "Спочатку старі"
		},
		"_chat": {
			"messages": "Повідомлення",
			"noMessagesYet": "Повідомлень поки немає",
			"newMessage": "Нове повідомлення",
			"individualChat": "Особистий чат",
			"individualChat_description": "Майте особистий чат з іншою людиною.",
			"roomChat": "Група",
			"roomChat_description": "Чат з декількома людьми.\nВи також можете запрошувати людей які мають вимкнені особисті чати, якщо вони приймуть запрошення.",
			"createRoom": "Створити групу",
			"inviteUserToChat": "Запросите людей щоб почати переписуватися",
			"yourRooms": "Створені групи",
			"joiningRooms": "Чати, до яких ви доєднанні",
			"noInvitations": "Немає запрошень",
			"history": "Історія",
			"noRooms": "Груп не знайдено",
			"inviteUser": "Запросити користувачів",
			"sentInvitations": "Відправленні запрошення",
			"join": "Приєднатися",
			"ignore": "Ігнорувати",
			"leave": "Залишити групу",
			"searchMessages": "Шукати повідомлення",
			"newline": "Новий рядок",
			"muteThisRoom": "Заглушити цю групу",
			"deleteRoom": "Видалити групу",
			"chatNotAvailableForThisAccountOrServer": "Чат не увімкнено на цьому сервері або для цього облікового запису.",
			"chatIsReadOnlyForThisAccountOrServer": "Чат доступний лише для читання для цього сервера або облікового запису. Ви не можете друкувати нові повідомлення або створювати/доєлнуватися до груп.",
			"chatNotAvailableInOtherAccount": "Функція чату вимкнена для іншого користувача.",
			"cannotChatWithTheUser": "Не можна почати чат з цим користувачем",
			"cannotChatWithTheUser_description": "Чат або недоступний або інший користувач не увімкнув його.",
			"youAreNotAMemberOfThisRoomButInvited": "Ви не учасник цієї групи, але ви маєте запрошення до неї. Будь ласка, прийміть запрошення, щоб доєднатися.",
			"doYouAcceptInvitation": "Чи приймаєте ви запрошення?",
			"chatWithThisUser": "Написати цьому користувачу",
			"thisUserAllowsChatOnlyFromFollowers": "Цей користувач приймає особисті повідомлення лише від підписників.",
			"thisUserAllowsChatOnlyFromFollowing": "Цей користувач приймає особисті повідомлення лише від тих користувачів, на яких має підписку.",
			"thisUserAllowsChatOnlyFromMutualFollowing": "Цей користувач приймає особисті повідомлення лише від користувачів, з якими вони взаємні підписники.",
			"thisUserNotAllowedChatAnyone": "Цей користувач не приймає особисті повідомлення від усіх.",
			"chatAllowedUsers": "З ким дозволити переписуватися",
			"chatAllowedUsers_note": "Ви можете переписуватися з людьми, яким ви відправили повідомлення, не зважаючи на це налаштування.",
			"_chatAllowedUsers": {
				"everyone": "Усі",
				"followers": "Тільки ваши підписники",
				"following": "Тільки користувачі, за якими ви слідкуєте",
				"mutual": "Тільки підписники, за якими ви слідкуєте",
				"none": "Ніхто"
			}
		},
		"_emojiPalette": {
			"palettes": "Палітра",
			"enableSyncBetweenDevicesForPalettes": "Увімкнути синхронізацію палітр між пристроями",
			"paletteForMain": "Головна палітра",
			"paletteForReaction": "Палітра реакцій"
		},
		"_settings": {
			"driveBanner": "Ви можете курувати та налаштовувати диск, дивитися використовування, та керувати налаштуваннями вивантаження файлів. ",
			"pluginBanner": "Ви можете розширювати функції клієнту за допомогою плагінів. Ви можете завантажити плагіни, налаштовувати та керувати окремо.",
			"notificationsBanner": "Ви можете налаштовувати типи та кількість сповіщень від сервера також як і спливні сповіщення.",
			"api": "API",
			"webhook": "Веб хук",
			"serviceConnection": "Інтеграції",
			"serviceConnectionBanner": "Керуйте та налаштовуйте токени доступу та веб хуки задля інтегрування сторонніх додатків або сервісів.",
			"accountData": "Інформація про обліковий запис",
			"accountDataBanner": "Експортуйте та імпортуйте щоб керувати інформацією облікового запису.",
			"muteAndBlockBanner": "Ви можете змінювати налаштування та керувати ними, щоб ховати контент та обмежувати дії від певних користувачів.",
			"accessibilityBanner": "Ви можете персоналізувати клієнтський зовнішній вигляд та поведінку, та змінювати налаштування щоб оптимізувати використовування. ",
			"privacyBanner": "Ви можете змінювати налаштування, пов'язані з конфіденційністю облікового запису, такі як видимість змісту, виявність, та підтвердження підписок.",
			"securityBanner": "Ви можете змінювати налаштування, пов'язані з безпекою облікового запису, такі як пароль, методи входження, засоби аутентифікації, й Passkeys.",
			"preferencesBanner": "Ви можете змінювати загальну поведінку клієнту згідно з вашими побажаннями.",
			"appearanceBanner": "Ви можете налаштовувати зовнішній вигляд та показ клієнту згідно з вашими побажаннями.",
			"soundsBanner": "Ви можете змінювати налаштування звукових ефектів для відтворення у клієнті.",
			"timelineAndNote": "Стрічка та нотатки",
			"makeEveryTextElementsSelectable": "Зробити всі текстові елементи здатними до виділення",
			"makeEveryTextElementsSelectable_description": "Ввімкнення цього може зменшити зручність використання у деяких випадках.",
			"useStickyIcons": "Зробити так, щоб іконки слідкували, поки гортаєш",
			"enableHighQualityImagePlaceholders": "Показувати заповнювачі для високоякісних зображень ",
			"uiAnimations": "Анімації інтерфейсу користувача",
			"showNavbarSubButtons": "Показувати додаткові кнопки на панелі навігації",
			"ifOn": "Коли ввімкнено",
			"ifOff": "Коли вимкнено",
			"enableSyncThemesBetweenDevices": "Синхронізувати встановленні теми між пристроями",
			"enablePullToRefresh": "Потягніть щоб оновити",
			"enablePullToRefresh_description": "Під час використовування миші, перетягувати коли натиснуто його колесо",
			"realtimeMode_description": "Стабілізує з'єднання з сервером й оновлює контент у реальному часі. Це може збільшити використання трафіку та споживання пам'яті.",
			"contentsUpdateFrequency": "Частота оновлення контенту",
			"contentsUpdateFrequency_description": "Більше значення спричиняє до швидшого оновлення контенту, але зменшує продуктивність й збільшує споживання трафіку як і використання пам'яті. ",
			"contentsUpdateFrequency_description2": "Коли режим реального часу увімкнуто, контент оновляється у реальному часі попри цього налаштування. ",
			"showUrlPreview": "Показувати попередній перегляд посилань",
			"showAvailableReactionsFirstInNote": "Показувати доступні реакції зверху.",
			"enableAnimatedImages": "Увімкнути анімовані зображення",
			"settingsPersistence_title": "Збереження налаштувань",
			"settingsPersistence_description1": "Ввімкнення збереження налаштувань запобігає загублення значень налаштувань.",
			"settingsPersistence_description2": "Це налаштування може бути неможливо увімкнути залежно від умов.",
			"_chat": {
				"showSenderName": "Показувати ім'я відправника",
				"sendOnEnter": "Використовувати Enter для відправлення"
			}
		},
		"_preferencesProfile": {
			"profileName": "Ім'я профілю",
			"profileNameDescription": "Встановіть ім'я яке ідентифікує цей пристрій.",
			"profileNameDescription2": "Наприклад: \"Сімейний комп'ютер\", \"Телефон\"",
			"manageProfiles": "Керувати профілями",
			"shareSameProfileBetweenDevicesIsNotRecommended": "Ми не рекомендуємо використовувати той самий профіль на декількох пристроях.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Якщо існують налаштування, які ви бажаєте синхронізувати між декількома пристроями, увімкніть пункт \"Синхронізувати між декількома пристроями\"  окремо для кожного пристрою."
		},
		"_preferencesBackup": {
			"autoBackup": "Автоматичні резервні копії",
			"restoreFromBackup": "Відновити резервну копію",
			"noBackupsFoundTitle": "Резервних копій не знайдено",
			"noBackupsFoundDescription": "Автоматично створених резервних копій не знайдено, але якщо ви зберегли файл з резервними копіями, ви можете імпортувати його та відновити їх.",
			"selectBackupToRestore": "Оберіть резервну копію для відновлення",
			"youNeedToNameYourProfileToEnableAutoBackup": "Ім'я профілю повинно існувати, щоб увімкнути автоматичні резервні копії.",
			"autoPreferencesBackupIsNotEnabledForThisDevice": "Автоматичне резервне копіювання налаштувань вимкнуто для цього пристрою.",
			"backupFound": "Резервну копію налаштувань знайдено",
			"forceBackup": "Примусово створити резервну копію налаштувань"
		},
		"_accountSettings": {
			"requireSigninToViewContents": "Вимога входу для перегляду контенту",
			"requireSigninToViewContentsDescription1": "Вимагатиму входження для перегляду усіх нотаток й іншого створеного вами контенту. Це матиме ефект на запобігання збирачів збирати вашу інформацію.",
			"requireSigninToViewContentsDescription2": "Контент не буде показуватися у попередніх переглядах посилань (OGP), в інтеграціях у вебсторінки, або на серверах, які не підтримують цитати у нотатках.",
			"requireSigninToViewContentsDescription3": "Ці обмеження можуть не бути застосованими до федеративного контенту з інших видалених серверів.",
			"makeNotesFollowersOnlyBefore": "Показувати минулі нотатки лише для підписників",
			"makeNotesFollowersOnlyBeforeDescription": "Поки ця функція ввімкнена, тільки підписники можуть бачити нотатки створенні до обраної дати та часу або були видимі протягом зазначеного часу. У разі вимкнення, статус публікації нотаток також буде відновлено. ",
			"makeNotesHiddenBefore": "Зробити минулі нотатки приватними",
			"makeNotesHiddenBeforeDescription": "Поки ця функція ввімкнена, тільки ви можете бачити нотатки створенні до обраної дати та часу або були видимі протягом зазначеного часу. У разі вимкнення, статус публікації нотаток також буде відновлено. ",
			"mayNotEffectForFederatedNotes": "Це не впливає на об'єднанні з видаленим сервером нотатки.",
			"mayNotEffectSomeSituations": "Ці обмеження спрощенні. Вони можуть бути не застосовуваними у деяких випадках, таких як перегляд на видаленому сервері під час модерації. ",
			"notesHavePassedSpecifiedPeriod": "Нотатки, які знаходяться в обраному періоді",
			"notesOlderThanSpecifiedDateAndTime": "Нотатки, які були створені до обраної дати та часу"
		},
		"_abuseUserReport": {
			"forward": "Переслати",
			"forwardDescription": "Переслати скаргу до видаленого сервера як анонімний системний обліковий запис.",
			"resolve": "Вирішити",
			"accept": "Прийняти",
			"reject": "Відхилити",
			"resolveTutorial": "Якщо зміст скарги правдивий, оберіть \"Прийняти\" щоб вирішити її.\nЯкщо зміст скарги брехливий, оберіть \"Відхилити\" щоб проігнорувати її."
		},
		"_delivery": {
			"status": "Статус доставлення",
			"resume": "Відновити доставлення",
			"_type": {
				"manuallySuspended": "Призупинено власноруч",
				"goneSuspended": "Сервер призупинено через видалення серверу",
				"autoSuspendedForNotResponding": "Сервер призупинено через відсутність відповідей",
				"softwareSuspended": "Призупинено через припинення оновлення програмного забезпечення"
			}
		},
		"_bubbleGame": {
			"howToPlay": "Як грати",
			"hold": "Затримати",
			"_score": {
				"score": "Рахунок",
				"scoreYen": "Кількість зроблених грошей",
				"highScore": "Найвищий рахунок",
				"maxChain": "Максимальна кількість ",
				"yen": "{yen} Єн",
				"estimatedQty": "{qty} Шматків",
				"scoreSweets": "{onigiriQtyWithUnit} Оніґірі"
			},
			"_howToPlay": {
				"section1": "Відкоректуйте позицію та скиньте об'єкт у коробку.",
				"section2": "Коли два однакових об'єкти доторкаються один одного, вони створять один більший об'єкт, й ви отримаєте бали до рахунку.",
				"section3": "Гра закінчується коли об'єкти переповнюють коробку. Розраховуйте на більший рахунок, поки з'єднуєте об'єкти заради уникнення переповнення коробки!"
			}
		},
		"_announcement": {
			"forExistingUsers": "Тільки для існуючих користувачів",
			"forExistingUsersDescription": "Це оголошення буде показано лише існуючим користувачам, якщо публікацію ввімкнуто.",
			"needConfirmationToRead": "Вимагати окреме підтвердження заради позначення прочитаним",
			"needConfirmationToReadDescription": "Окремий запит заради позначення цього оголошення прочитаним буде показано якщо ввімкнуто. Це оголошення також буде виключено з будь-якого функціоналу \"Позначити як прочитане\".",
			"end": "Архівувати оголошення",
			"tooManyActiveAnnouncementDescription": "Велика кількість оголошень може погіршити досвід користувача. Будь ласка, архівуйте оголошення, які здаються вам неактуальними.",
			"readConfirmTitle": "Позначити як прочитане?",
			"readConfirmText": "Це позначить зміст \"{title}\" як прочитаний.",
			"shouldNotBeUsedToPresentPermanentInfo": "Краще за все використовувати оголошення щоб повідомляти про свіжу й обмежену по часу інформацію, аніж стару й постійно актуальну.",
			"dialogAnnouncementUxWarn": "Наявність двох або більше оголошення типу діалогу водночас може суттєво вплинути на досвід користувача, тому, будь ласка, використовуйте їх обережно.",
			"silence": "Без оповіщення",
			"silenceDescription": "Ввімкнення цього пункту вимкне повідомлення користувача про оголошення, й користувач не буде вимушеним його читати."
		},
		"_initialAccountSetting": {
			"accountCreated": "Ваш обліковий запис успішно створено!",
			"letsStartAccountSetup": "Для початку нумо підготуймо ваш профіль.",
			"letsFillYourProfile": "Спочатку нумо підготуймо ваш профіль.",
			"profileSetting": "Налаштування профілю",
			"privacySetting": "Налаштування конфіденційності",
			"theseSettingsCanEditLater": "Ви завжди можете змінити ці налаштування пізніше.",
			"youCanEditMoreSettingsInSettingsPageLater": "Є ще багато налаштувань які ви можете змінити у розділу \"Налаштування\". Обов'язково завітайте туди.",
			"followUsers": "Спробуйте підписатися на інших користувачів, щоб створити свою хронологію.",
			"pushNotificationDescription": "Ввімкнення оповіщень дозволить вам отримувати оголошення від {name} прямо на ваш пристрій.",
			"initialAccountSettingCompleted": "Обліковий запис підготовано!",
			"haveFun": "Насолоджуйтесь {name}!",
			"youCanContinueTutorial": "Ви можете продовжити посібник по тому, як використовувати {name} (Misskey), або ви можете закінчити посібник й відразу почати користуватися ним. ",
			"startTutorial": "Увімкнути посібник",
			"skipAreYouSure": "Ви й правда бажаєте пропустити підготування профілю? (нуймо, не треба)",
			"laterAreYouSure": "Ви й правда бажаєте підготувати профіль пізніше?"
		},
		"_initialTutorial": {
			"launchTutorial": "Почати посібник",
			"title": "Посібник",
			"wellDone": "Ай, молодець! Відмінно!",
			"skipAreYouSure": "Вимкнути посібник?",
			"_landing": {
				"title": "Ласкаво просимо до Посібника",
				"description": "Тут ви можете ознайомитися з основами використання Misskey та його особливостями. "
			},
			"_note": {
				"title": "Що таке нотатка?",
				"description": "Пости у Misskey називають \"Нотатки\". Нотатки відсортовані хронологічно й  оновлюються у реальному часі.",
				"reply": "Натисніть на кнопку, щоб відповісти на повідомлення. Відповідати на відповіді також можливо.",
				"renote": "Ви можете поділитися цією нотаткою у своїй стрічці. Ви також можете цитувати її у ваших коментарях.",
				"reaction": "Ви можете додавати реакції на нотатки. Детальніше це буде пояснено на наступній сторінці.",
				"menu": "Ви можете переглядати дані о нотатці, копіювати посилання, й виконувати інші дії."
			},
			"_reaction": {
				"title": "Що таке реакція?",
				"description": "На нотатки можна додавати різні реакції. Реакції дозволяють вам передавати такі нюанси, які не передати звичайною \"вподобайкою\".",
				"letsTryReacting": "Реакції можна додавати натискаючи на кнопку \"+\" на нотатці. Спробуйте додати реакцію на цю прикладкову нотатку!",
				"reactToContinue": "Додайте реакцію, щоб продовжити.",
				"reactNotification": "Ви отримаєте оголошення у реальному часі, якщо хтось додасть реакцію на вашу нотатку.",
				"reactDone": "Ви можете скасувати реакцію натискаючи на кнопку \"-\"."
			},
			"_timeline": {
				"title": "Концепт Стрічок",
				"description1": "Misskey надає декілька стрічок в залежності від того, як ви ними користуєтесь (деякі можуть бути недоступні в залежності від правил серверу).",
				"home": "Ви можете переглядати нотатки від облікових записів на які ви підписані. ",
				"local": "Ви можете переглядати нотатки від усіх користувачів цього сервера.",
				"social": "Нотатки з домашньої й локальної стрічки будуть показані тут.",
				"global": "Ви можете переглядати нотатки з усіх під'єднаних серверів.",
				"description2": "Ви можете перемикатися між стрічками зверху вашого екрану у будь-який час.",
				"description3": "Також є спискові стрічки й канальні стрічки. Детальніше написано у {link}."
			},
			"_postNote": {
				"title": "Налаштування публікації нотатки",
				"description1": "Коли ви публікуєте нотатку у Missket, доступно декілька її налаштувань. Публікація буде виглядати ось так.",
				"_visibility": {
					"description": "Ви можете обмежити хто може побачити вашу нотатку.",
					"public": "Цю нотатку буде видно для кожного користувача.",
					"home": "Показується лише у домашній стрічці. Люди відвідуючи ваш профіль, через підписки, або через реноти можуть побачити їх. ",
					"followers": "Цю нотатку зможуть побачити лише ваші підписники, й ренотнути цю нотатку неможливо.",
					"direct": "Цю нотатку зможуть побачити лише обрані користувачі, та їм буде оголошено про це. Може використовуватися як альтернатива особливим повідомленням.",
					"doNotSendConfidencialOnDirect1": "Будьте обережними з відсиланням конфіденційної інформації!",
					"doNotSendConfidencialOnDirect2": "Адміністратор сервера може бачити що ви пишете. Будьте обережними с чутливою інформацією коли відправляєте особисті нотатки користувачам на ненадійні сервери.",
					"localOnly": "Публікування з цією позначкою не буде передаватися приєднаним серверам. Користувачі на інших серверах не зможуть переглядати ці нотатки напряму, всупереч налаштуванню зверху."
				},
				"_cw": {
					"title": "Попередження щодо змісту",
					"description": "Замість тіла буде показано зміст секції \"коментарі\". Натискання \"прочитати більше\" покаже тіло.",
					"_exampleNote": {
						"cw": "Увага: тут нема котиків!",
						"note": "Їх тут і насправді нема. Я ж попереджав!"
					},
					"useCases": "Це використовується у разі вимоги правил серверу, для обов'язкових нотаток, або заради самообмеження чутливого контенту."
				}
			},
			"_howToMakeAttachmentsSensitive": {
				"title": "Як позначати додатки як чутливі?",
				"description": "Позначайте як чутливі додатки якщо цього вимагають правила серверу, або якщо ви вважаєте, що це потрібно.",
				"tryThisFile": "Спробуйте позначити додане зображення як чутливе!",
				"_exampleNote": {
					"note": "Упс, щось я зробив не так..."
				},
				"method": "Щоб позначити додаток як чутливий, натисніть на мініатюру файлу, відкрийте меню, й натисніть \"Позначити як чутливе\".",
				"sensitiveSucceeded": "Коли додаєте файли, будь ласка, позначайте їх як чутливі у разі вимозі цього правилами серверу.",
				"doItToContinue": "Позначте доданий файл як чутливий щоб продовжити."
			},
			"_done": {
				"title": "Ви завершили посібник! 🎉",
				"description": "Показані функції це лише мала частина. Щоб дізнатися детальніше про використання Misskey, зверніться до {link}."
			}
		},
		"_timelineDescription": {
			"home": "У домашній стрічці ви можете бачити нотатки від облікових записів, на які ви підписані.",
			"local": "У локальній стрічці ви можете побачити нотатки від усіх користувачів серверу.",
			"social": "Соціальна стрічка показує нотатки й з домашньої, й з локальної стрічок. ",
			"global": "У глобальній стрічці ви можете побачити нотатки з усіх під'єднаних серверів."
		},
		"_serverRules": {
			"description": "Набір правил які будуть показані перед реєстрацією. Налаштування короткого огляду Умов Сервісу рекомендовано."
		},
		"_serverSettings": {
			"iconUrl": "Посилання на іконку",
			"appIconDescription": "Вказує іконку яку треба використовувати коли {host} показано як застосунок.",
			"appIconUsageExample": "Наприклад: як PWA, або коли показано як закладку на домашній сторінці на телефоні.",
			"appIconStyleRecommendation": "Оскільки іконку можна обрізати до квадрата або кола, рекомендується використовувати іконку з кольоровою рамкою навколо змісту.",
			"appIconResolutionMustBe": "Мінімальним розміром є {resolution}.",
			"manifestJsonOverride": "Перевизначення manifest.json ",
			"shortName": "Коротке ім'я",
			"shortNameDescription": "Скорочення для ім'я інстанції, яке може бути показано, якщо повне ім'я задовге.",
			"fanoutTimelineDescription": "Сильно покращує продуктивність отримання стрічки й зменшує навантаженість на базу даних, якщо ввімкнуто. Натомість Redis споживатиму більшу кількість пам'яті. Розгляньте вимкнення у випадку малої кількості пам'яті серверу або його нестабільності."
		},
		"_role": {
			"condition": "Умови",
			"_options": {
				"canManageCustomEmojis": "Керування користувацькими емодзі",
				"canManageAvatarDecorations": "Керувати прикрасами аватара"
			}
		},
		"_sfx": {
			"chatMessage": "Написати цьому користувачу"
		},
		"_widgets": {
			"chat": "Написати цьому користувачу"
		},
		"_widgetOptions": {
			"height": "Висота",
			"_button": {
				"colored": "Кольоровий"
			},
			"_clock": {
				"size": "Розмір"
			},
			"_birthdayFollowings": {
				"period": "Тривалість"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Видимість",
				"menu_title": "Меню"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Добірка",
				"chat": "Написати цьому користувачу"
			}
		},
		"_moderationLogTypes": {
			"createInvitation": "Створити запрошення"
		},
		"_search": {
			"searchScopeUser": "Вказаний користувач"
		},
		"watermark": "Водяний знак",
		"defaultPreset": "Default Preset",
		"_watermarkEditor": {
			"opacity": "Непрозорість",
			"scale": "Розмір",
			"text": "Текст",
			"qr": "QR-код",
			"position": "Позиція",
			"type": "Тип",
			"image": "Зображення",
			"advanced": "Розширені",
			"angle": "Кут",
			"failedToLoadImage": "Не вдалося завантажити зображення"
		},
		"_imageEffector": {
			"failedToLoadImage": "Не вдалося завантажити зображення",
			"_fxs": {
				"grayscale": "Чорно-білий",
				"stripe": "Смуги"
			},
			"_fxProps": {
				"angle": "Кут",
				"scale": "Розмір",
				"size": "Розмір",
				"offset": "Позиція",
				"color": "Колір",
				"opacity": "Непрозорість",
				"lightness": "Яскравість"
			}
		},
		"drafts": "Чернетка",
		"_drafts": {
			"restore": "Відновити"
		},
		"qr": "QR-код",
		"_qr": {
			"showTabTitle": "Відображення",
			"raw": "Текст"
		}
	},
	"vi-VN": {
		"softwareName": "Tên phần mềm",
		"uploadNFiles": "Tải lên {n} tập tin",
		"newNote": "Ghi chú mới",
		"notificationSoundSettings": "Cài đặt âm thanh thông báo",
		"cannotPreview": "Không thể xem trước",
		"sourceCodeIsNotYetProvided": "Mã nguồn hiện chưa có sẵn, vui lòng liên hệ với quản trị viên để khắc phục sự cố này.",
		"impressum": "Thông tin nhà điều hành",
		"impressumUrl": "URL thông tin nhà điều hành",
		"pleaseSelectAccount": "Chọn tài khoản của bạn",
		"preferences": "Thiết lập môi trường",
		"accessibility": "Khả năng tiếp cận",
		"preferencesProfile": "Hồ sơ sở thích",
		"preferenceSyncConflictTitle": "Cài đặt tồn tại trên máy chủ",
		"preferenceSyncConflictText": "Các thiết lập đồng bộ hóa được bật sẽ lưu các giá trị của chúng vào máy chủ. Tuy nhiên, có những giá trị hiện có trên máy chủ. Bạn muốn ghi đè lên bộ giá trị nào?",
		"chat": "Trò chuyện",
		"driveAboutTip": "Trong Drive, danh sách các tệp bạn đã tải lên trước đây sẽ được hiển thị.<br>\nBạn có thể sử dụng lại chúng khi đính kèm vào ghi chú, hoặc tải lên trước các tệp để đăng sau.<br>\n<b>Lưu ý rằng nếu bạn xóa một tệp, tệp đó cũng sẽ biến mất khỏi tất cả những nơi đã sử dụng tệp đó (ghi chú, trang, ảnh đại diện, biểu ngữ, v.v.).</b><br>\nBạn cũng có thể tạo các thư mục để sắp xếp chúng.",
		"inMinutes": "phút",
		"inDays": "ngày",
		"widgets": "Tiện ích",
		"presets": "Mẫu thiết lập",
		"previewingThemeRestore": "Khôi phục",
		"_imageEditing": {
			"_vars": {
				"filename": "Tên tập tin"
			}
		},
		"_imageFrameEditor": {
			"header": "Ảnh bìa",
			"font": "Phông chữ",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		},
		"_settings": {
			"preferencesBanner": "Bạn có thể cấu hình hành vi chung của máy khách theo sở thích của mình."
		},
		"_widgetOptions": {
			"height": "Chiều cao",
			"_button": {
				"colored": "Với màu"
			},
			"_clock": {
				"size": "Kích thước"
			},
			"_birthdayFollowings": {
				"period": "Thời hạn"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Hiển thị",
				"menu_title": "Menu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Lưu bài viết"
			}
		},
		"_watermarkEditor": {
			"opacity": "Độ trong suốt",
			"scale": "Kích thước",
			"text": "Văn bản",
			"position": "Vị trí",
			"type": "Loại",
			"image": "Hình ảnh",
			"advanced": "Nâng cao",
			"angle": "Góc"
		},
		"_imageEffector": {
			"_fxProps": {
				"angle": "Góc",
				"scale": "Kích thước",
				"size": "Kích thước",
				"offset": "Vị trí",
				"color": "Màu sắc",
				"opacity": "Độ trong suốt",
				"lightness": "Độ sáng"
			}
		},
		"_qr": {
			"showTabTitle": "Hiển thị",
			"raw": "Văn bản"
		},
		"sendPushNotificationReadMessageCaption": "Tiêu tốn pin của máy bạn có thể tăng lên hơn nữa."
	},
	"ar-SA": {
		"copyRemoteLink": "نسخ الرابط البعيد",
		"copyLinkRenote": "نسخ رابط أعادة النشر",
		"cannotPreview": "تتعذر المعاينة",
		"inMinutes": "د",
		"inDays": "ي",
		"widgets": "التطبيقات المُصغّرة",
		"presets": "إعدادات مسبقة",
		"previewingThemeRestore": "استرجاع",
		"_imageEditing": {
			"_vars": {
				"filename": "اسم الملف"
			}
		},
		"_imageFrameEditor": {
			"font": "الخط",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		},
		"_widgetOptions": {
			"height": "الإرتفاع",
			"_button": {
				"colored": "ملوّن"
			},
			"_clock": {
				"size": "الحجم"
			},
			"_birthdayFollowings": {
				"period": "المدة"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "الظهور",
				"menu_title": "القائمة"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "مِشبك"
			}
		},
		"_watermarkEditor": {
			"opacity": "الشفافية",
			"scale": "الحجم",
			"text": "نص",
			"position": "الموضع",
			"type": "نوع",
			"image": "صور",
			"advanced": "متقدم"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "الحجم",
				"size": "الحجم",
				"offset": "الموضع",
				"color": "اللون",
				"opacity": "الشفافية"
			}
		},
		"_qr": {
			"showTabTitle": "المظهر",
			"raw": "نص"
		}
	},
	"bn-BD": {
		"inMinutes": "মিনিট",
		"inDays": "দিন",
		"widgets": "উইজেটগুলি",
		"_imageEditing": {
			"_vars": {
				"filename": "ফাইলের নাম"
			}
		},
		"_imageFrameEditor": {
			"header": "হেডার",
			"font": "ফন্ট",
			"fontSerif": "সেরিফ",
			"fontSansSerif": "স্যান্স সেরিফ"
		},
		"_widgetOptions": {
			"height": "উচ্চতা",
			"_button": {
				"colored": "রঙ্গিন"
			},
			"_clock": {
				"size": "আকার"
			},
			"_birthdayFollowings": {
				"period": "ব্যাপ্তিকাল"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "দৃশ্যমানতা",
				"menu_title": "মেনু"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "ক্লিপ"
			}
		},
		"_watermarkEditor": {
			"opacity": "অস্বচ্ছতা",
			"scale": "আকার",
			"text": "লেখা",
			"image": "ছবি",
			"advanced": "উন্নত"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "আকার",
				"size": "আকার",
				"color": "রং",
				"opacity": "অস্বচ্ছতা",
				"lightness": "উজ্জ্বল করুন"
			}
		},
		"_qr": {
			"showTabTitle": "প্রদর্শন",
			"raw": "লেখা"
		}
	},
	"ca-ES": {
		"cancelFollowRequestConfirm": "Vols cancel·lar la teva sol·licitud de seguiment a {name}?",
		"rejectFollowRequestConfirm": "Vols rebutjar la sol·licitud de seguiment de {name}?",
		"selectClip": "Seleccioneu un fragment",
		"preprocessing": "Preparant",
		"uploadNFiles": "Pujar {n} arxius",
		"readAllChatMessages": "Marcar tots els missatges com a llegits",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "\"{x}\" es troba activat. Vols desactivar la sincronització i canviar de mode manualment?",
		"unselectFolder": "Deixa de seleccionar la carpeta",
		"dropHereToUpload": "Arrossega els arxius fins aquí per pujar-los al servidor",
		"uploadFolderDeletionConfirm": "Aquesta carpeta ha estat designada com a destinació predeterminada per a les pujades. Si l'elimineu, ja no serà la destinació predeterminada i els fitxers pujaran al directori arrel.",
		"showMediaListByGridInWideArea": "Mostra la llista de medis en vista quadrícula quan l'amplada de la pantalla ho permeti",
		"newNote": "Notes noves",
		"notificationSoundSettings": "Configuració del so de notificació",
		"unsetMfa": "Desactiva l'autenticació de dos factors",
		"unsetMfaConfirm": "Voldries desactivar l'autenticació de dos factors?",
		"removeFromAntenna": "Elimina d'aquesta Antena",
		"removeNoteFromAntennaConfirm": "Vols eliminar aquesta nota de '{name}'?",
		"disableShowingAnimatedImages_caption": "Si les imatges animades no es reprodueixen, independentment d'aquesta configuració, és possible que la configuració d'accessibilitat del navegador i el sistema operatiu, els modes d'estalvi d'energia i similars estiguin interferint.",
		"needToRestartServerToApply": "És necessari reiniciar el servidor perquè tinguin efecte els canvis.",
		"expiration": "",
		"cannotUploadBecauseUnallowedFileType": "Impossible pujar l'arxiu no és un tipus de fitxer autoritzat.",
		"cannotUploadBecauseNoSuchFolder": "No es pot trobar la carpeta de pujada. Si us plau, comproveu la configuració de la ubicació de pujada per defecte.",
		"pleaseAllowPushNotification": "Si us plau, permet les notificacions del navegador",
		"browserPushNotificationDisabled": "No s'ha pogut obtenir permisos per les notificacions",
		"browserPushNotificationDisabledDescription": "No tens permisos per enviar notificacions des de {serverName}. Activa les notificacions a la configuració del teu navegador i tornar-ho a intentar.",
		"cannotPreview": "No es pot previsualitzar",
		"custom": "Personalitzat",
		"usersSearchNotAvailable": "La cerca d'usuaris no està disponible.",
		"showRoleBadgesOfRemoteUsers": "Mostrar insígnies de rols d'instàncies remotes ",
		"notifyUsers": "Usuaris que han activat les notificacions de publicacions",
		"emailVerificationFailedError": "Hem tingut un problema en verificar la teva adreça de correu electrònic. És probable que l'enllaç estigui caducat.",
		"cannotSelectSensitiveMedia": "No podeu seleccionar mitjans sensibles",
		"cannotSelectSensitiveMediaDescription": "Si aquest error apareix tot i que no heu marcat el contingut com a sensible vosaltres mateixos, pot ser que s'hagi considerat un mitjà sensible per una detecció automàtica.\nSi, d'acord amb les normes del servidor, no cal que ho sigui, desactiveu la configuració de contingut sensible del fitxer i torneu-ho a provar.",
		"draft": "Esborrany ",
		"draftsAndScheduledNotes": "Esborranys i publicacions programades",
		"preferenceSyncConflictChoiceMerge": "Integració ",
		"directMessage": "Xateja amb aquest usuari",
		"directMessage_short": "Missatge",
		"advice": "Consell",
		"realtimeMode": "Mode en temps real",
		"turnItOn": "Activar",
		"turnItOff": "Desactivar",
		"emojiMute": "Silenciar emojis",
		"emojiUnmute": "Deixar de silenciar emojis",
		"muteX": "Silenciar {x}",
		"unmuteX": "Deixar de silenciar {x}",
		"abort": "Cancel·lar",
		"tip": "Trucs i consells",
		"redisplayAllTips": "Torna ha mostrat tots els trucs i consells",
		"hideAllTips": "Amagar tots els trucs i consells",
		"defaultImageCompressionLevel": "Nivell de comprensió de la imatge per defecte",
		"defaultImageCompressionLevel_description": "Baixa, conserva la qualitat de la imatge però la mida de l'arxiu és més gran. <br>Alta, redueix la mida de l'arxiu però també la qualitat de la imatge.",
		"defaultCompressionLevel": "Nivell de compressió predeterminat",
		"defaultCompressionLevel_description": "Si el redueixes augmentaràs la qualitat de la imatge, però la mida de l'arxiu serà més gran. <br>Si augmentes l'opció redueixes la mida de l'arxiu i la qualitat de la imatge és pitjor.",
		"inMinutes": "Minut(s)",
		"inDays": "Di(a)(es)",
		"safeModeEnabled": "Mode segur activat",
		"pluginsAreDisabledBecauseSafeMode": "Les extensions no estan activades perquè el mode segur està activat.",
		"customCssIsDisabledBecauseSafeMode": "El CSS personalitzat no s'aplica perquè el mode segur es troba activat.",
		"themeIsDefaultBecauseSafeMode": "El tema predeterminat es farà servir mentre el mode segur estigui activat. Una vegada es desactivi el mode segur es restablirà el tema escollit.",
		"thankYouForTestingBeta": "Gràcies per ajudar-nos a provar la versió beta!",
		"createUserSpecifiedNote": "Crear notes especificades per l'usuari ",
		"schedulePost": "Programar una nota",
		"scheduleToPostOnX": "Programar una nota per {x}",
		"scheduledToPostOnX": "S'ha programat la nota per {x}",
		"schedule": "Programa",
		"scheduled": "Programat",
		"widgets": "Ginys",
		"deviceInfo": "Informació del dispositiu",
		"deviceInfoDescription": "En fer consultes tècniques influir la següent informació pot ajudar a resoldre'l més ràpidament.",
		"youAreAdmin": "Ets l'administrador ",
		"frame": "Marc",
		"presets": "Predefinit",
		"zeroPadding": "Sense omplir",
		"nothingToConfigure": "No hi ha res a configurar",
		"viewRenotedChannel": "Mirar el canal d'impulsos ",
		"previewingTheme": "Previsualització del tema",
		"previewingThemeRestore": "Restaurar",
		"accessToken": "Token d'accés",
		"chooseEmojiPalette": "Selecciona el calaix d'emojis",
		"addToEmojiPalette": "Afegeix al calaix d'emojis",
		"emojiPaletteAlreadyAddedConfirm": "Aquest emoji ja està inclòs en aquest calaix d'emojis. Vols afegir-lo de nou?",
		"append": "Afegeix al final",
		"prepend": "Afegeix al principi",
		"urlPreviewSensitiveList": "Llista d'URLs per restringir la visualització de miniatures",
		"urlPreviewSensitiveListDescription": "Si separeu els termes amb un espai, s'interpretarà com una condició 'AND'; si els separeu amb un salt de línia, s'interpretarà com una condició 'OR'. Si envolupeu els termes amb barres obliqües, s'interpretarà com una expressió regular. Si es troba una coincidència, la miniatura ja no es mostrarà.",
		"pixelatedZoom": "Mode de zoom d'art pixelat",
		"_imageEditing": {
			"_vars": {
				"caption": "Títol de l'arxiu",
				"filename": "Nom del Fitxer",
				"filename_without_ext": "Nom de l'arxiu sense extensió ",
				"year": "Any",
				"month": "Mes",
				"day": "Dia",
				"hour": "Hora",
				"minute": "Minut",
				"second": "Segon",
				"camera_model": "Nom de la càmera ",
				"camera_lens_model": "Nom de la lent",
				"camera_mm": "Distància focal",
				"camera_mm_35": "Distància focal (equivalent a 35 mm)",
				"camera_f": "Obertura",
				"camera_s": "Velocitat d'obturació",
				"camera_iso": "Sensibilitat ISO",
				"gps_lat": "Latitud ",
				"gps_long": "Longitud "
			}
		},
		"_imageFrameEditor": {
			"title": "Edició de fotogrames ",
			"tip": "Pots decorar les imatges afegint etiquetes que continguin marcs i metadades.",
			"header": "Capçalera",
			"footer": "Peu de pàgina ",
			"borderThickness": "Amplada de la vora",
			"labelThickness": "Amplada de l'etiqueta ",
			"labelScale": "Mida de l'etiqueta ",
			"centered": "Alinea al centre",
			"captionMain": "Peu de foto (gran)",
			"captionSub": "Peu de foto (petit)",
			"availableVariables": "Variables disponibles",
			"withQrCode": "Codi QR",
			"backgroundColor": "Color del fons",
			"textColor": "Color del text",
			"font": "Lletra tipogràfica",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "Sortir sense desar?",
			"failedToLoadImage": "Error en carregar la imatge"
		},
		"_compression": {
			"_quality": {
				"high": "Qualitat alta",
				"medium": "Qualitat mitjana",
				"low": "Qualitat baixa"
			},
			"_size": {
				"large": "Mida gran",
				"medium": "Mida mitjana",
				"small": "Mida petita"
			}
		},
		"_order": {
			"newest": "Més recent",
			"oldest": "Antigues primer"
		},
		"_chat": {
			"messages": "Missatge",
			"youAreNotAMemberOfThisRoomButInvited": "No participes en aquesta sala, però has rebut una invitació. Per participar accepta la invitació.",
			"doYouAcceptInvitation": "Acceptes la invitació?"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "Mostrar marcadors de posició per imatges d'alta qualitat",
			"uiAnimations": "Animacions de la interfície",
			"realtimeMode_description": "Estableix una connexió amb el servidor i actualitza el contingut en temps real. Pot consumir més dades i bateria.",
			"contentsUpdateFrequency": "Freqüència d'adquisició del contingut",
			"contentsUpdateFrequency_description": "Com més alt sigui l'adquisició de contingut en temps real, més baixa el rendiment i més consum de dades i bateria.",
			"contentsUpdateFrequency_description2": "Quan s'activa el mode en temps real, el contingut s'actualitza en temps real, independentment d'aquesta configuració.",
			"showUrlPreview": "Mostrar vista prèvia d'URL",
			"showAvailableReactionsFirstInNote": "Mostra les reacciones que pots fer servir al damunt",
			"showPageTabBarBottom": "Mostrar les pestanyes de les línies de temps a la part inferior",
			"emojiPaletteBanner": "Pots registrar ajustos preestablerts com paletes perquè es mostrin permanentment al selector d'emojis, o personalitzar la configuració de visió del selector.",
			"enableAnimatedImages": "Activar imatges animades",
			"settingsPersistence_title": "Persistència de la configuració ",
			"settingsPersistence_description1": "Habilitar la persistència de la configuració permet que no es perdi la informació de la configuració ",
			"settingsPersistence_description2": "Depenent de l'entorn pot ser que no puguis habilitar aquesta opció.",
			"autoplayEmbededPlayerOfUrlPreview": "Reprodueix automàticament el reproductor incrustat per a les previsualitzacions d'URL",
			"expandUrlPreviewAutomatically": "Expandir automàticament les previsualitzacions d'URL"
		},
		"_preferencesProfile": {
			"manageProfiles": "Gestionar perfils",
			"shareSameProfileBetweenDevicesIsNotRecommended": "No recomanem compartir el mateix perfil en diferents dispositius.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Si hi ha ajustos que vols sincronitzar entre diferents dispositius activa l'opció \"Sincronitza entre diferents dispositius\" individualment per cada una de les diferents opcions."
		},
		"_preferencesBackup": {
			"forceBackup": "Còpia de seguretat forçada de la configuració "
		},
		"_followApproval": {
			"groupTitle": "Segueix la sol·licitud aprovada",
			"inactiveDescription": "Com que tots els seguiments estaran subjectes a aprovació, no s'aplicaran els paràmetres basats en el temps. Si desactiveu el sistema d'aprovació de seguiments, s'aplicaran de nou els paràmetres següents.",
			"title": "Establiu que els seguiments de comptes nous requereixin aprovació.",
			"autoAcceptDescription": "Fins i tot si has configurat el teu compte perquè requereixi aprovació per als nous seguidors, o si estàs pendent de sol·licituds de seguiment de nous comptes, les persones que segueixes seran aprovades automàticament.",
			"description": "Les sol·licituds de seguiment d'usuaris que no t'han seguit durant el període especificat es consideraran sol·licituds de seguiment. Això no afectarà els teus seguidors actuals. Si tens habilitada l'aprovació automàtica per als usuaris que segueixes, aquests usuaris seran aprovats automàticament.",
			"local": "Segueix usuaris locals",
			"localDescription": "Això es determina pel temps transcorregut des que es va crear el compte en aquest servidor.",
			"remote": "Seguidors d'usuaris remots",
			"remoteDescription": "Això es determina pel temps transcorregut des que aquest servidor va reconèixer per primera vegada aquest compte, en lloc de la data i l'hora de creació a l'altre servidor.",
			"useDefault": "Utilitzar valors per defecte (actualment desactivat)",
			"custom": "Especifiqueu un període",
			"period": "Període que requereix aprovació",
			"unit": "Unitat",
			"invalidPeriod": "La durada és incorrecta. Si us plau, introduïu una durada d'almenys 1 segon, dins de l'interval permès."
		},
		"_announcement": {
			"autoArchiveAt": "Data i hora d'arxivament automàtic",
			"autoArchiveAtDescription": "Un cop hagin passat la data i l'hora especificades, aquest avís s'arxivarà automàticament. Si aquest camp es deixa en blanc, no s'arxivarà automàticament.",
			"autoArchiveAtMustBeInFuture": "Indiqueu una data i una hora per a l'arxivament automàtic posteriors a la data i l'hora actuals."
		},
		"_serverSettings": {
			"remoteNotesCleaning": "Neteja automàtica de notes remotes",
			"remoteNotesCleaning_description": "Quan activis aquesta opció, periòdicament es netejaran les notes remotes que no es consultin, això evitarà que la base de dades se",
			"remoteNotesCleaningMaxProcessingDuration": "Duració màxima del temps de funcionament del procés de neteja",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Duració mínima de conservació de les notes",
			"singleUserMode": "Mode un usuari",
			"singleUserMode_description": "Si ets l'únic usuari d'aquesta instància, activant aquest mode optimitzaràs el funcionament.",
			"signToActivityPubGet": "Formar sol·licituds GET",
			"signToActivityPubGet_description": " Això normalment hauria d'estar activat. Desactivar aquesta opció pot millorar els problemes de comunicació amb algunes de les instàncies federades, però també pot fer impossibles les comunicacions amb altres servidors.",
			"proxyRemoteFiles": "Proxy d'arxius remots",
			"proxyRemoteFiles_description": "Quan està habilitat, fa de proxy i serveix arxius remots. Això ajuda a generar les miniatures de les imatges i a protegir la privacitat dels usuaris.",
			"allowExternalApRedirect": "Permetre el reencaminament per consultes fent servir ActivityPub.",
			"allowExternalApRedirect_description": "Si aquesta opció s'activa, altres servidors poden consultar continguts de tercers mitjançant aquest servidor, però això pot donar peu a la suplantació de continguts.",
			"userGeneratedContentsVisibilityForVisitor": "L'abast de la publicació del contingut generat per l'usuari",
			"userGeneratedContentsVisibilityForVisitor_description": "Això ajuda a evitar problemes com que continguts remots inadequats que no hagin estat moderats correctament es publiquin a internet mitjançant el teu servidor.",
			"userGeneratedContentsVisibilityForVisitor_description2": "La publicació incondicional de tots els continguts del servidor a internet, incloent-hi els continguts remots rebuts pel servidor, comporta riscos. Això és extremadament important per els espectadors que desconeixen el caràcter descentralitzat dels continguts, ja que poden percebre erroneament els continguts remots com contingut generat per el propi servidor.",
			"restartServerSetupWizardConfirm_title": "Vols tornar a executar l'assistent de configuració inicial del servidor?",
			"restartServerSetupWizardConfirm_text": "Algunes configuracions actuals seran restablertes.",
			"entrancePageStyle": "Estil de la pàgina d'inici",
			"showTimelineForVisitor": "Mostrar la línia de temps",
			"showActivitiesForVisitor": "Mostrar activitat",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Tot obert al públic ",
				"localOnly": "Només es publiquen els continguts locals, el contingut remot es manté privat",
				"none": "Tot privat"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize_caption": "Pot haver-hi la possibilitat que existeixin altres opcions de configuració de l'etapa anterior, com podria ser el proxy invers i la CDN.",
				"maxFileSize_caption2": "La configuració de la mida màxima de fitxer per a tot el servidor és {max}. Per permetre la pujada de fitxers més grans, si us plau, canvieu aquesta opció al fitxer de configuració de Misskey.",
				"canSearchUsers": "Pot cercar usuaris",
				"canCreateChannel": "Previsualitzant el tema",
				"uploadableFileTypes": "Tipus de fitxers que en podeu pujar",
				"uploadableFileTypes_caption": "Especifica el tipus MIME. Es poden especificar diferents tipus MIME separats amb una nova línia, i es poden especificar comodins amb asteriscs (*). (Per exemple: image/*)",
				"uploadableFileTypes_caption2": "Pot que no sigui possible determinar el tipus MIME d'alguns arxius. Per permetre aquests tipus d'arxius afegeix {x} a les especificacions.",
				"noteDraftLimit": "Nombre possible d'esborranys de notes al servidor",
				"scheduledNoteLimit": "Màxim nombre de notes programades que es poden crear simultàniament",
				"watermarkAvailable": "Pots fer servir la marca d'aigua"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "La detecció de mitjans sensibles s'ha delegat a un servei extern (sensitive-detector). Per utilitzar aquesta funció, cal configurar un servei sidecar separat i establir els detalls de connexió que es detallen a continuació. Si no es configuren els detalls de connexió, no es durà a terme cap detecció (el contingut es tractarà com a no sensible).",
			"apiUrl": "URL per connectar-se al servei de verificació",
			"apiUrlDescription": "L'URL base del servei de detector de sensibilitat (per exemple, http://localhost:3009). Si us connecteu a un servei en una xarxa privada, afegiu la xarxa de destinació a la configuració `allowedPrivateNetworks` del fitxer de configuració. Si utilitzeu un proxy, configureu també `proxyBypassHosts`. Si es deixa en blanc, no es realitzaran comprovacions de sensibilitat.",
			"apiKey": "Clau de l'API",
			"apiKeyDescription": "Introduïu això si l'autenticació (token Bearer) està configurada al costat del servei d'autenticació. Si no està configurada, deixeu aquest camp en blanc.",
			"timeout": "Temps d'espera (mil·lisegons)",
			"timeoutDescription": "1 Aquesta és la durada del temps mort per sol·licitud de validació.",
			"maxImagesPerRequest": "1 Nombre màxim d'imatges per sol·licitud",
			"maxImagesPerRequestDescription": "1 Quan s'analitzen múltiples fotogrames, com en un vídeo, aquest és el nombre màxim d'imatges que es poden enviar en una única petició. Qualsevol imatge que superi aquest límit es dividirà en parts i s'enviarà seqüencialment. Assegureu-vos que aquest ajust no superi el valor de `maxParts` al costat del `sensitive-detector` (per defecte: 10). Si es supera aquest límit, totes les imatges d'aquest lot es consideraran no sensibles."
		},
		"_theme": {
			"copyThemeCode": "Copiar el codi del tema"
		},
		"_time": {
			"month": "Mes(os)"
		},
		"_permissions": {
			"write:admin:unset-mfa": "Desactiva l'autenticació de dos factors per a un usuari"
		},
		"_auth": {
			"alreadyAuthorized": "Aquesta aplicació ja té accés."
		},
		"_widgetOptions": {
			"showHeader": "Mostrar la capçalera",
			"transparent": "Fons transparent",
			"height": "Alçada ",
			"_button": {
				"colored": "Colorit"
			},
			"_clock": {
				"size": "Mida",
				"thickness": "Amplada de l'agulla ",
				"thicknessThin": "Esvelt ",
				"thicknessMedium": "Normal",
				"thicknessThick": "Gruixut ",
				"graduations": "Marques de l'esfera ",
				"graduationDots": "Punt",
				"graduationArabic": "Nombres àrabs ",
				"fadeGraduations": "Efecte gradient ",
				"sAnimation": "Animació de la maneta dels segons",
				"sAnimationElastic": "Real",
				"sAnimationEaseOut": "Suau",
				"twentyFour": "Format 24 hores",
				"labelTime": "Temps",
				"labelTz": "Fus horari",
				"labelTimeAndTz": "Hora i fus horari",
				"timezone": "Fus horari",
				"showMs": "Mostrar mil·lisegons",
				"showLabel": "Mostrar etiqueta"
			},
			"_jobQueue": {
				"sound": "Reprodueix so"
			},
			"_rss": {
				"url": "URL del canal RSS",
				"refreshIntervalSec": "Interval d'actualitzacions (segons)",
				"maxEntries": "Nombre màxim d'entrades a mostrar"
			},
			"_rssTicker": {
				"shuffle": "Visualització aleatòria ",
				"duration": "Velocitat desplaçament bàner informatiu ",
				"reverse": "Desplaçament contrari"
			},
			"_birthdayFollowings": {
				"period": "Període"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "Hi ha arxius que no s'han carregat, vols descartar-los i tancar el formulari?",
			"uploaderTip": "L'arxiu encara no s'ha carregat. Des del menú arxiu pots canviar el nom, retallar imatges, posar marques d'aigua i comprimir o no l'arxiu. Els arxius es carreguen automàticament quan públiques una nota.",
			"showHowToUse": "Mostrar les instruccions",
			"_howToUse": {
				"content_title": "Cos principal",
				"content_description": "Introdueix el contingut que vols publicar.",
				"toolbar_title": "Barra d'eines ",
				"toolbar_description": "Pots adjuntar arxius o enquestes, afegir anotacions o etiquetes i inserir emojis o mencions.",
				"account_title": "Menú del compte",
				"account_description": "Pots anar canviant de comptes per publicar o veure una llista d'esborranys i les publicacions programades del teu compte.",
				"visibility_title": "Visibilitat",
				"visibility_description": "Pots configurar la visibilitat de les teves notes.",
				"menu_title": "Menú",
				"menu_description": "Pots fer altres accions com desar esborranys, programar publicacions i configurar reaccions.",
				"submit_title": "Botó per publicar",
				"submit_description": "Publica les teves notes. També pots fer servir Ctrl + Enter / Cmd + Enter"
			}
		},
		"_play": {
			"visibilityDescription": ""
		},
		"_notification": {
			"scheduledNotePosted": "Una nota programada ha sigut publicada",
			"scheduledNotePostFailed": "Ha fallat la publicació d'una nota programada",
			"_types": {
				"scheduledNotePosted": "Nota programada amb èxit ",
				"scheduledNotePostFailed": "Ha fallat la programació de la nota"
			}
		},
		"_deck": {
			"showHowToUse": "Veure la descripció de la interfície d'usuari ",
			"_howToUse": {
				"addColumn_title": "Afegir columna",
				"addColumn_description": "Pots seleccionar i afegir tipus de columnes.",
				"settings_title": "Configuració de la interfície d'usuari ",
				"settings_description": "Pots configurar la interfície d'usuari amb detall.",
				"switchProfile_title": "Canviar perfil",
				"switchProfile_description": "Pots desar el disseny de la interfície d'usuari com un perfil i anar canviant entre ells quan vulguis."
			},
			"_columns": {
				"clip": "Retalls"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "Esborra la cua de feina",
			"promoteQueue": "Tornar a intentar la feina de la cua",
			"unsetMfa": "Desactiva l'autenticació de dos factors per a l'usuari"
		},
		"_fileViewer": {
			"usage": "Ús "
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "Amagar les miniatures de la vista prèvia d'URL",
				"description": "Les imatges en miniatura de la vista prèvia d'URL ja no es carreguen"
			},
			"_disableUrlPreview": {
				"title": "Desactivar la vista prèvia d'URL",
				"description": "Desactiva la funció de previsualització d'URL. A diferència de les imatges en miniatura soles, això redueix la càrrega de la mateixa informació vinculada."
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "Permet la redirecció de la visualització prèvia ",
			"allowRedirectDescription": "Estableix si es mostra o no la redirecció a la vista prèvia quan l'adreça URL introduïda té una redirecció. Si es desactiva s'estalvien recursos del servidor, però no es mostrarà el contingut de la redirecció."
		},
		"_bootErrors": {
			"otherOption4": "Iniciar Misskey en mode segur"
		},
		"_search": {
			"postFrom": "Publicat el",
			"postTo": "Publicat el"
		},
		"_serverSetupWizard": {
			"installCompleted": "La instal·lació de Misskey ha finalitzat!",
			"firstCreateAccount": "Primer crea un compte d'administrador.",
			"accountCreated": "Compte d'administrador creat.",
			"serverSetting": "Configuració del servidor",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "Aquest assistent t'ajuda a fer una configuració òptima del servidor.",
			"settingsYouMakeHereCanBeChangedLater": "Els canvis que facis ara poden modificar-se més tard.",
			"howWillYouUseMisskey": "Com es fa servir Misskey?",
			"_use": {
				"single": "Servidor per una sola persona",
				"single_description": "Fes-ho servir com el teu propi servidor dedicat",
				"single_youCanCreateMultipleAccounts": "Es poden crear diferents comptes segons siguin les teves necessitats, inclús quan es fa servir com a servidor unipersonal.",
				"group": "Servidor per a grups",
				"group_description": "Invita altres usuaris de la teva confiança i fes-ho servir amb més d'una persona.",
				"open": "Servidor obert",
				"open_description": "Operar per donar cabuda a un nombre no determinat d'usuaris."
			},
			"openServerAdvice": "Acceptar un nombre no determinat d'usuaris comporta alguns riscos. Es recomana operar amb un sistema de moderació fiable per fer front als problemes.",
			"openServerAntiSpamAdvice": "També s'ha de tenir molta cura amb la seguretat, per exemple habilitant funcions anti-bot com reCAPTCHA, per assegurar-te que el teu servidor no es converteix en un trampolí per contingut brossa.",
			"howManyUsersDoYouExpect": "Quantes persones preveus?",
			"_scale": {
				"small": "Menys de 100 (petita escala)",
				"medium": "Més de 100 i menys de 1000 (mida mitjana)",
				"large": "Més de 1000 persones (gran escala)"
			},
			"largeScaleServerAdvice": "Els grans servidors poden requerir coneixements avançats d'infraestructures, com balanceig de càrregues i replicació de base de dades.",
			"doYouConnectToFediverse": "Desitges connectar-te amb el Fedivers?",
			"doYouConnectToFediverse_description1": "Quan es connecta amb una xarxa de servidors distribuïts (Fedivers), els continguts poden intercanviar-se amb altres servidors i entre ells.",
			"doYouConnectToFediverse_description2": "La connexió amb el Fedivers també es coneix com a \"federació\".",
			"youCanConfigureMoreFederationSettingsLater": "Les configuracions avançades, com especificar els servidors amb els quals es pot federar, es poden fer més tard.",
			"remoteContentsCleaning": "Neteja automàtica del contingut rebut",
			"remoteContentsCleaning_description": "Quan es comença a federar es rep un munt de contingut, quan s'activa la neteja automàtica el contingut antic que no es consulta serà eliminat del servidor, el que permet estalviar espai d'emmagatzematge.",
			"adminInfo": "Informació de l'administrador ",
			"adminInfo_description": "Estableix la informació de l'administrador que es farà servir per rebre consultes.",
			"adminInfo_mustBeFilled": "Aquesta informació ha de ser omplerta si el servidor té els registres oberts o la federació es troba activada.",
			"followingSettingsAreRecommended": "Es recomana la següent configuració ",
			"applyTheseSettings": "Aplicar aquesta configuració ",
			"skipSettings": "Saltar la configuració ",
			"settingsCompleted": "Configuració finalitzada ",
			"settingsCompleted_description": "Gràcies per la teva ajuda. Ara que ja està tot llest, pots començar a fer servir el servidor immediatament.",
			"settingsCompleted_description2": "La configuració avançada del servidor també poden fer-se des del \"Tauler de control\".",
			"donationRequest": "Una donació, si us plau",
			"_donationRequest": {
				"text1": "Misskey és un programari gratuït fet per voluntaris.",
				"text2": "Si ho desitges, agrairíem molt la teva donació per poder seguir desenvolupant el projecte.",
				"text3": "També hi ha privilegis especials per als donants!"
			}
		},
		"_uploader": {
			"editImage": "Edició d'imatges",
			"compressedToX": "Comprimit a {x}",
			"savedXPercent": "{x}% d'estalvi ",
			"abortConfirm": "Hi ha un arxiu que no s'ha pujat, vols cancel·lar?",
			"doneConfirm": "Hi han fitxers no pujats, vols completar-los?",
			"maxFileSizeIsX": "La mida màxima d'arxiu que es pot pujar és {x}.",
			"allowedTypes": "Tipus de fitxers que en podeu pujar",
			"tip": "L'arxiu encara no s'ha carregat. En aquest quadre de diàleg, pots comprovar, canviar el nom, comprimir i retallar l'arxiu abans de pujar-lo. Quan estigui llest pots iniciar la càrrega polsant el boto \"Pujar\""
		},
		"_clientPerformanceIssueTip": {
			"title": "Si creus que el consum de bateria és molt alt",
			"makeSureDisabledAdBlocker": "Desactiva els bloquejadors de publicitat",
			"makeSureDisabledAdBlocker_description": "Els bloquejadors d'anuncis pot afectar el rendiment, comprova que no estiguin activats per característiques del sistema operatiu o del navegador.",
			"makeSureDisabledCustomCss": "Desactiva CSS personalitzat",
			"makeSureDisabledCustomCss_description": "L'anul·lació dels estils pot afectar el rendiment. Comprova que el CSS personalitzat o les extensions que reescriuen estils no estiguin activats.",
			"makeSureDisabledAddons": "Desactiva extensions",
			"makeSureDisabledAddons_description": "Algunes extensions poden interferir en el comportament del client i afectar el rendiment. Desactiva les extensions del navegador i comprovar-ho."
		},
		"_clip": {
			"tip": "Clip és una funció que permet organitzar les teves notes."
		},
		"_userLists": {
			"tip": "Es poden crear llistes amb qualsevol usuari. La llista creada es pot mostrar com una línia de temps."
		},
		"watermark": "Marca d'aigua ",
		"defaultPreset": "Per defecte",
		"_watermarkEditor": {
			"tip": "A la imatge es pot afegir una marca d'aigua com informació sobre drets.",
			"quitWithoutSaveConfirm": "Sortir sense desar?",
			"driveFileTypeWarn": "Aquest arxiu no és compatible",
			"driveFileTypeWarnDescription": "Selecciona un arxiu d'imatge ",
			"title": "Editar la marca d'aigua ",
			"cover": "Cobrir-ho tot",
			"repeat": "Repetir",
			"preserveBoundingRect": "Ajusta'l per evitar que sobresortir en fer la rotació ",
			"opacity": "Opacitat",
			"scale": "Mida",
			"text": "Text",
			"qr": "Codi QR",
			"position": "Posició ",
			"margin": "Marge",
			"type": "Tipus",
			"image": "Imatges",
			"advanced": "Avançat",
			"angle": "Angle",
			"stripe": "Bandes",
			"stripeWidth": "Amplada de la banda",
			"stripeFrequency": "Freqüència de la banda",
			"polkadot": "Lunars",
			"checker": "Escacs",
			"polkadotMainDotOpacity": "Opacitat del lunar principal",
			"polkadotMainDotRadius": "Mida del lunar principal",
			"polkadotSubDotOpacity": "Opacitat del lunar secundari",
			"polkadotSubDotRadius": "Mida del lunar secundari",
			"polkadotSubDotDivisions": "Nombre de punts secundaris",
			"leaveBlankToAccountUrl": "Si deixes aquest camp buit, es farà servir l'URL del teu compte",
			"failedToLoadImage": "Error en carregar la imatge"
		},
		"_imageEffector": {
			"title": "Efecte",
			"addEffect": "Afegeix un efecte",
			"discardChangesConfirm": "Vols descartar els canvis i sortir?",
			"failedToLoadImage": "Error en carregar la imatge",
			"_fxs": {
				"chromaticAberration": "Aberració cromàtica",
				"glitch": "Glitch",
				"mirror": "Mirall",
				"invert": "Inversió cromàtica ",
				"grayscale": "Monocrom ",
				"blur": "Desenfocament",
				"pixelate": "Mosaic",
				"vignette": "Vinyeta",
				"bloom": "Florir",
				"colorAdjust": "Correcció de color",
				"colorClamp": "Compressió cromàtica ",
				"colorClampAdvanced": "Compressió de cromàtica avançada ",
				"distort": "Distorsió ",
				"threshold": "Binarització",
				"zoomLines": "Saturació de línies ",
				"stripe": "Bandes",
				"polkadot": "Lunars",
				"checker": "Escacs",
				"blockNoise": "Bloqueig de soroll",
				"tearing": "Trencament d'imatge ",
				"fill": "Omplir"
			},
			"_fxProps": {
				"angle": "Angle",
				"scale": "Mida",
				"size": "Mida",
				"radius": "Radi",
				"samples": "Mida de la mostra",
				"offset": "Posició ",
				"color": "Color",
				"opacity": "Opacitat",
				"additiveBlend": "Síntesi additiva",
				"normalize": "Normalitzar",
				"amount": "Quantitat",
				"lightness": "Brillantor",
				"contrast": "Contrast",
				"hue": "Tonalitat",
				"brightness": "Brillantor",
				"saturation": "Saturació",
				"max": "Màxim",
				"min": "Mínim",
				"direction": "Direcció ",
				"phase": "Fase",
				"frequency": "Freqüència ",
				"strength": "Intensitat",
				"glitchChannelShift": "Canvi de canal ",
				"seed": "Llavors",
				"redComponent": "Component vermell",
				"greenComponent": "Component verd",
				"blueComponent": "Component blau",
				"threshold": "Llindar",
				"centerX": "Centre de X",
				"centerY": "Centre de Y",
				"density": "Densitat",
				"zoomLinesOutlineThickness": "Amplada de les vores exteriors",
				"zoomLinesMaskSize": "Diàmetre del centre",
				"circle": "Cercle"
			}
		},
		"drafts": "Esborrany ",
		"_drafts": {
			"select": "Seleccionar esborrany",
			"cannotCreateDraftAnymore": "S'ha sobrepassat el nombre màxim d'esborranys que es poden crear.",
			"cannotCreateDraft": "Amb aquest contingut no es poden crear esborranys.",
			"delete": "Esborrar esborranys",
			"deleteAreYouSure": "Vols esborrar els esborranys?",
			"noDrafts": "No hi ha esborranys",
			"replyTo": "Respondre a {user}",
			"quoteOf": "Citar les notes de {user}",
			"postTo": "Destinat a {channel}",
			"saveToDraft": "Desar com a esborrany",
			"restoreFromDraft": "Restaurar des dels esborranys",
			"restore": "Restaurar esborrany",
			"listDrafts": "Llistat d'esborranys",
			"schedule": "Programació esborranys",
			"listScheduledNotes": "Llista de notes programades",
			"cancelSchedule": "Cancel·lar la programació"
		},
		"qr": "Codi QR",
		"_qr": {
			"showTabTitle": "Veure",
			"readTabTitle": "Escanejar ",
			"shareTitle": "{name} {acct}",
			"shareText": "Segueix-me al Fediverse",
			"chooseCamera": "Seleccionar càmera ",
			"cannotToggleFlash": "No es pot activar el flaix",
			"turnOnFlash": "Activar el flaix",
			"turnOffFlash": "Apagar el flaix",
			"startQr": "Reiniciar el lector de codis QR",
			"stopQr": "Parar el lector de codis QR",
			"noQrCodeFound": "No s'ha trobat cap codi QR",
			"scanFile": "Escanejar la imatge des del dispositiu",
			"raw": "Text",
			"mfm": "MFM"
		}
	},
	"cs-CZ": {
		"searchThisUsersNotes": "Prohledat poznámky uživatele",
		"deleteFile": "Smazat soubor",
		"softwareName": "Software",
		"preprocessing": "Připravuji...",
		"areYouSure": "Jste si jistí?",
		"uploadNFiles": "Uploadovat {n} souborů",
		"readAllChatMessages": "Označit všechny zprávy za přečtené",
		"startChat": "Začít chat",
		"fileNotSelected": "Nebyl vybrán žádný soubor",
		"folder": "Složka ",
		"showFile": "Procházet soubory",
		"moderationNote": "Poznámka moderátora",
		"menuStyle": "Styl nabídky",
		"drawer": "Boční menu",
		"newNote": "Nová poznámka",
		"adminPermission": "Administrátorská práva",
		"threeMonths": "3 měsíce",
		"oneYear": "1 rok",
		"threeDays": "3 dny",
		"cannotPreview": "Náhled se nezdařil",
		"audio": "Zvuk",
		"audioFiles": "Zvuk",
		"archived": "Archivované",
		"unarchive": "Obnovit",
		"forYou": "Pro vás",
		"inMinutes": "Minut",
		"inDays": "Dnů",
		"widgets": "Widgety",
		"presets": "Předvolba",
		"previewingThemeRestore": "Obnovit",
		"_imageEditing": {
			"_vars": {
				"filename": "Název souboru"
			}
		},
		"_imageFrameEditor": {
			"header": "Nadpis",
			"font": "Písmo",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		},
		"_widgetOptions": {
			"height": "Výška",
			"_button": {
				"colored": "Barevné"
			},
			"_clock": {
				"size": "Velikost"
			},
			"_birthdayFollowings": {
				"period": "Trvání"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Viditelnost",
				"menu_title": "Menu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Oříznout"
			}
		},
		"_watermarkEditor": {
			"opacity": "Průhlednost",
			"scale": "Velikost",
			"text": "Text",
			"position": "Pozice",
			"type": "Typ",
			"image": "Obrázky",
			"advanced": "Pokročilé"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "Velikost",
				"size": "Velikost",
				"offset": "Pozice",
				"color": "Barva",
				"opacity": "Průhlednost",
				"lightness": "Zesvětlit"
			}
		},
		"_qr": {
			"showTabTitle": "Zobrazit",
			"raw": "Text"
		}
	},
	"da-DK": {
		"headlineMisskey": ""
	},
	"de-DE": {
		"cancelFollowRequestConfirm": "Möchten Sie die Voll-Anfrage an {name} zurückziehen?",
		"rejectFollowRequestConfirm": "Möchtest du die Follow-Anfrage von {name} ablehnen?",
		"selectClip": "Clip auswählen",
		"preprocessing": "In Vorbereitung",
		"uploadNFiles": "Lade {n} Dateien hoch",
		"readAllChatMessages": "Alle Nachrichten als gelesen markieren",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "\"{x}\" ist eingeschaltet. Möchtest du die Synchronisation ausschalten und den Modus manuell wechseln?",
		"unselectFolder": "Ordnerauswahl aufheben",
		"dropHereToUpload": "Dateien hier ablegen, um sie hochzuladen.",
		"showMediaListByGridInWideArea": "Medienlisten auf breiteren Bildschirmen nebeneinander anzeigen",
		"newNote": "Neue Notiz",
		"notificationSoundSettings": "Benachrichtigungston festlegen",
		"unsetMfa": "Zwei-Faktor-Authentisierung deaktivieren",
		"unsetMfaConfirm": "Möchtest du die Zwei-Faktor-Authentisierung wirklich deaktivieren?",
		"removeFromAntenna": "Aus dieser Antenne entfernen",
		"removeNoteFromAntennaConfirm": "Möchtest du wirklich diese Notiz aus {name} entfernen?",
		"disableShowingAnimatedImages_caption": "Unabhängig von dieser Einstellung kann es vorkommen, dass animierte Bilder nicht abgespielt werden, wenn z. B. die Barrierefreiheits- oder Energiespareinstellungen des Browsers oder des Betriebssystems eingreifen.",
		"needToRestartServerToApply": "Diese Einstellung tritt nach einem Neustart des Servers in Kraft.",
		"cannotUploadBecauseUnallowedFileType": "Hochladen nicht möglich wegen unzulässigem Dateityp.",
		"pleaseAllowPushNotification": "Bitte erlauben Sie Benachrichtigungen in Ihrem Browser.",
		"browserPushNotificationDisabled": "Das Abrufen der Berechtigung zum Senden von Benachrichtigungen ist fehlgeschlagen.",
		"browserPushNotificationDisabledDescription": "Sie haben keine Berechtigung, Benachrichtigungen von {serverName} zu senden. Bitte erlauben Sie Benachrichtigungen in den Browser-Einstellungen und versuchen Sie es erneut.",
		"cannotPreview": "Vorschau nicht anzeigbar",
		"custom": "Benutzerdefiniert",
		"usersSearchNotAvailable": "Die Benutzersuche ist nicht verfügbar.",
		"showRoleBadgesOfRemoteUsers": "Rollensymbole anzeigen, die Remote-Benutzern zugewiesen wurden.",
		"notifyUsers": "Benutzer mit aktivierten Beitragsbenachrichtigungen",
		"emailVerificationFailedError": "Es gab ein Problem bei der Überprüfung Ihrer E-Mail-Adresse. Der Link ist möglicherweise abgelaufen.",
		"draft": "Entwurf",
		"draftsAndScheduledNotes": "Entwürfe und geplante Beiträge",
		"preferenceSyncConflictChoiceMerge": "Zusammenführen",
		"directMessage": "Mit dem Benutzer chatten",
		"directMessage_short": "Nachrichten",
		"advice": "Tipps",
		"realtimeMode": "Echtzeit-Modus",
		"turnItOn": "Einschalten",
		"turnItOff": "Ausschalten",
		"emojiMute": "Emoji stummschalten",
		"emojiUnmute": "Emoji-Stummschaltung aufheben",
		"muteX": "{x} stummschalten",
		"unmuteX": "Stummschaltung von {x} aufheben",
		"abort": "Abbrechen",
		"tip": "Tipps und Tricks",
		"redisplayAllTips": "Alle „Tipps und Tricks“ wieder anzeigen",
		"hideAllTips": "Alle „Tipps und Tricks“ ausblenden",
		"defaultImageCompressionLevel": "Standard-Bildkomprimierungsstufe",
		"defaultImageCompressionLevel_description": "Ein niedrigerer Wert erhält die Bildqualität, erhöht aber die Dateigröße. <br>Höhere Werte reduzieren die Dateigröße, verringern aber die Bildqualität.",
		"defaultCompressionLevel": "Standard-Kompressionsgrad",
		"defaultCompressionLevel_description": "Bei einem niedrigeren Wert bleibt die Qualität erhalten, aber die Dateigröße nimmt zu.<br> Bei einem höheren Wert lässt sich die Dateigröße verringern, aber die Qualität nimmt ab.",
		"inMinutes": "Minute(n)",
		"inDays": "Tag(en)",
		"safeModeEnabled": "Der abgesicherte Modus ist aktiviert.",
		"pluginsAreDisabledBecauseSafeMode": "Da der abgesicherte Modus aktiviert ist, sind alle Plugins deaktiviert.",
		"customCssIsDisabledBecauseSafeMode": "Da der abgesicherte Modus aktiviert ist, wird benutzerdefiniertes CSS nicht angewendet.",
		"themeIsDefaultBecauseSafeMode": "Solange der abgesicherte Modus aktiviert ist, wird das Standard-Theme verwendet. Wenn Sie den abgesicherten Modus deaktivieren, wird es wieder zurückgesetzt.",
		"thankYouForTestingBeta": "Vielen Dank für Ihre Unterstützung beim Testen der Beta-Version!",
		"createUserSpecifiedNote": "Benutzerdefinierte Notiz erstellen",
		"scheduleToPostOnX": "Der Beitrag wird für {x} geplant.x",
		"scheduledToPostOnX": "Der Beitrag ist für {x} geplant.",
		"schedule": "Planen",
		"scheduled": "Geplant",
		"widgets": "Widgets",
		"deviceInfo": "Geräteinformation",
		"deviceInfoDescription": "Bei technischen Anfragen kann es hilfreich sein, die folgenden Informationen anzugeben, da dies zur Lösung des Problems beitragen kann.",
		"youAreAdmin": "Sie sind ein Administrator",
		"frame": "Rahmen",
		"presets": "Vorlage",
		"zeroPadding": "Nullauffüllung",
		"nothingToConfigure": "Es sind keine Einstellungen verfügbar",
		"previewingThemeRestore": "Wiederherstellen",
		"_imageEditing": {
			"_vars": {
				"caption": "Dateibeschriftung",
				"filename": "Dateiname",
				"filename_without_ext": "Dateiname ohne Erweiterung",
				"year": "Jahr der Aufnahme",
				"month": "Monat der Aufnahme",
				"day": "Tag der Aufnahme",
				"hour": "Stunde der Aufnahmezeit",
				"minute": "Minute der Aufnahmezeit",
				"second": "Sekunde der Aufnahmezeit",
				"camera_model": "Kameraname",
				"camera_lens_model": "Objektivname",
				"camera_mm": "Brennweite",
				"camera_mm_35": "Brennweite (35-mm-Äquivalent)",
				"camera_f": "Blende",
				"camera_s": "Verschlusszeit",
				"camera_iso": "ISO-Empfindlichkeit",
				"gps_lat": "Breitengrad",
				"gps_long": "Längengrad"
			}
		},
		"_imageFrameEditor": {
			"title": "Rahmenbearbeitung",
			"tip": "Sie können das Bild dekorieren, indem Sie einen Rahmen sowie ein Etikett mit Metadaten hinzufügen.",
			"header": "Kopfzeile",
			"footer": "Fußzeile",
			"borderThickness": "Randbreite",
			"labelThickness": "Beschriftungsbreite",
			"labelScale": "Etikettenskala",
			"centered": "Zentriert",
			"captionMain": "Überschrift (groß)",
			"captionSub": "Beschriftung (klein)",
			"availableVariables": "Verfügbare Variablen",
			"withQrCode": "QR-Code",
			"backgroundColor": "Hintergrundfarbe",
			"textColor": "Textfarbe",
			"font": "Schriftart",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "Nicht gespeicherte Änderungen verwerfen?",
			"failedToLoadImage": "Das Laden des Bildes ist fehlgeschlagen."
		},
		"_compression": {
			"_quality": {
				"high": "Hohe Qualität",
				"medium": "Mittlere Qualität",
				"low": "Niedrige Qualität"
			},
			"_size": {
				"large": "Groß",
				"medium": "Medium",
				"small": "Klein"
			}
		},
		"_order": {
			"newest": "Neueste zuerst",
			"oldest": "Älteste zuerst"
		},
		"_chat": {
			"messages": "Nachrichten",
			"youAreNotAMemberOfThisRoomButInvited": "Du bist kein Teilnehmer in diesem Raum, aber du hast eine Einladung erhalten. Bitte nimm die Einladung an, um beizutreten.",
			"doYouAcceptInvitation": "Nimmst du die Einladung an?"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "Zeige Platzhalter für Bilder in hoher Qualität an",
			"uiAnimations": "Animationen der Benutzeroberfläche",
			"realtimeMode_description": "Stellt eine Verbindung mit dem Server her und aktualisiert die Inhalte in Echtzeit. Kann zu mehr Datenverkehr einem höheren Akkuverbrauch führen.",
			"contentsUpdateFrequency": "Häufigkeit des Abrufs von Inhalten",
			"contentsUpdateFrequency_description": "Je höher der Wert, desto häufiger werden die Inhalte aktualisiert, aber die Leistung sinkt und der Datenverkehr und der Akkuverbrauch steigen.",
			"contentsUpdateFrequency_description2": "Wenn der Echtzeitmodus aktiviert ist, werden die Inhalte unabhängig von dieser Einstellung in Echtzeit aktualisiert.",
			"showUrlPreview": "URL-Vorschau anzeigen",
			"showAvailableReactionsFirstInNote": "Zeige die verfügbaren Reaktionen im oberen Bereich an.",
			"showPageTabBarBottom": "Tab-Leiste der Seite unten anzeigen",
			"emojiPaletteBanner": "Sie können Voreinstellungen, die im Emoji-Picker dauerhaft angezeigt werden sollen, als Palette registrieren oder die Anzeigeart des Pickers anpassen.",
			"enableAnimatedImages": "Animierte Bilder aktivieren",
			"settingsPersistence_title": "Persistenz der Einstellungen",
			"settingsPersistence_description1": "Durch das Aktivieren der persistenten Speicherung der Einstellungen kann verhindert werden, dass Einstellungsinformationen verloren gehen.",
			"settingsPersistence_description2": "Je nach Umgebung ist eine Aktivierung möglicherweise nicht möglich."
		},
		"_preferencesProfile": {
			"manageProfiles": "Profile verwalten",
			"shareSameProfileBetweenDevicesIsNotRecommended": "Es wird nicht empfohlen, dasselbe Profil auf mehreren Geräten zu teilen.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Wenn es Einstellungselemente gibt, die Sie über mehrere Geräte synchronisieren möchten, aktivieren Sie bitte die Option „Über mehrere Geräte synchronisieren“ jeweils einzeln."
		},
		"_preferencesBackup": {
			"forceBackup": "Erzwungenes Backup der Einstellungen"
		},
		"_accountSettings": {
			"makeNotesHiddenBeforeDescription": ""
		},
		"_serverSettings": {
			"remoteNotesCleaning": "Automatische Bereinigung von Remote-Beiträgen",
			"remoteNotesCleaning_description": "Wenn diese Option aktiviert ist, werden Remote-Beiträge, die eine bestimmte Zeit überschritten haben, regelmäßig bereinigt, um ein Aufblähen der Datenbank zu verhindern.",
			"remoteNotesCleaningMaxProcessingDuration": "Maximale fortlaufende Dauer des Reinigungsverarbeitungsprozesses",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Mindestaufbewahrungsdauer für Notizen",
			"singleUserMode": "Einzelbenutzermodus",
			"singleUserMode_description": "Wenn du der einzige Benutzer dieses Servers bist, optimiert die Aktivierung dieses Modus die Leistung des Servers.",
			"signToActivityPubGet": "ActivityPub-GET-Anfragen signieren",
			"signToActivityPubGet_description": "Normalerweise sollte diese Option aktiviert sein. Die Deaktivierung kann Probleme im Zusammenhang mit der Föderation beheben, aber andererseits könnte sie die Föderation mit einigen anderen Servern deaktivieren.",
			"proxyRemoteFiles": "Proxy für Dateien fremder Instanzen",
			"proxyRemoteFiles_description": "Wenn diese Einstellung aktiviert ist, werden fremde Dateien über einen Proxyserver übertragen und bereitgestellt. Dies hilft bei der Erstellung von Vorschaubildern und schützt die Privatsphäre der Benutzer.",
			"allowExternalApRedirect": "Weiterleitungen für Anfragen über ActivityPub zulassen",
			"allowExternalApRedirect_description": "Wenn diese Option aktiviert ist, können andere Server Inhalte von Drittanbietern über diesen Server abfragen, was jedoch zu Content-Spoofing führen kann.",
			"userGeneratedContentsVisibilityForVisitor": "Sichtbarkeit von nutzergenerierten Inhalten für Gäste",
			"userGeneratedContentsVisibilityForVisitor_description": "Dies ist nützlich, um zu verhindern, dass unangemessene Inhalte, die nicht gut moderiert sind, ungewollt über deinen eigenen Server im Internet veröffentlicht werden.",
			"userGeneratedContentsVisibilityForVisitor_description2": "Die uneingeschränkte Veröffentlichung aller Inhalte des Servers im Internet, einschließlich der vom Server empfangenen Fremdinhalte, birgt Risiken. Dies ist besonders wichtig für Betrachter, die sich des dezentralen Charakters der Inhalte nicht bewusst sind, da sie selbst fremde Inhalte fälschlicherweise als auf dem Server erstellte Inhalte wahrnehmen könnten.",
			"restartServerSetupWizardConfirm_title": "Möchten Sie den Assistenten für die Ersteinrichtung des Servers erneut ausführen?",
			"restartServerSetupWizardConfirm_text": "Einige aktuelle Einstellungen werden zurückgesetzt.",
			"entrancePageStyle": "Stil der Einstiegsseite",
			"showTimelineForVisitor": "Zeitleiste anzeigen",
			"showActivitiesForVisitor": "Aktivitäten anzeigen",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Alles ist öffentlich",
				"localOnly": "Nur lokale Inhalte werden veröffentlicht, fremde Inhalte bleiben privat",
				"none": "Alles ist privat"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize_caption": "Bei einem Reverse Proxy oder einem CDN können andere vorgelagerte Konfigurationswerte vorhanden sein.",
				"canSearchUsers": "Nutzung der Benutzersuche",
				"uploadableFileTypes": "Hochladbare Dateitypen",
				"uploadableFileTypes_caption": "Gibt die zulässigen MIME-/Dateitypen an. Mehrere MIME-Typen können durch einen Zeilenumbruch getrennt angegeben werden, und Platzhalter können mit einem Sternchen (*) angegeben werden. (z. B. image/*)",
				"uploadableFileTypes_caption2": "Bei manchen Dateien ist es nicht möglich, den Typ zu bestimmen. Um solche Dateien zuzulassen, füge {x} der Spezifikation hinzu.",
				"noteDraftLimit": "Anzahl der möglichen Entwürfe für serverseitige Notizen",
				"scheduledNoteLimit": "Maximale Anzahl gleichzeitig erstellbarer geplanter Beiträge",
				"watermarkAvailable": "Kann die Wasserzeichenfunktion verwenden"
			}
		},
		"_theme": {
			"copyThemeCode": "Farbschemencode kopieren"
		},
		"_time": {
			"month": "Monat(e)"
		},
		"_auth": {
			"alreadyAuthorized": "Dieser Anwendung wurde bereits Zugriff gewährt."
		},
		"_widgetOptions": {
			"showHeader": "Kopfzeile anzeigen",
			"transparent": "Hintergrund transparent machen",
			"height": "Höhe",
			"_button": {
				"colored": "Farbig"
			},
			"_clock": {
				"size": "Größe",
				"thickness": "Dicke",
				"thicknessThin": "Dünn",
				"thicknessMedium": "Normal",
				"thicknessThick": "Dick",
				"graduations": "Zifferblattskala",
				"graduationDots": "Punkt",
				"graduationArabic": "Zahlen",
				"fadeGraduations": "Skala ausblenden",
				"sAnimation": "Zweite Animation",
				"sAnimationElastic": "Elastisch",
				"sAnimationEaseOut": "Weich",
				"twentyFour": "24-Stunden-Format",
				"labelTime": "Uhrzeit",
				"labelTz": "Zeitzone",
				"labelTimeAndTz": "Zeit und Zeitzone",
				"timezone": "Zeitzone",
				"showMs": "Millisekunden anzeigen",
				"showLabel": "Beschriftung anzeigen"
			},
			"_jobQueue": {
				"sound": "Ton abspielen"
			},
			"_rss": {
				"url": "RSS-Feed-URL",
				"refreshIntervalSec": "Aktualisierungsintervall (Sekunden)",
				"maxEntries": "Maximale Anzahl der angezeigten Einträge"
			},
			"_rssTicker": {
				"shuffle": "Zufällige Anzeigereihenfolge",
				"duration": "Banner-Scrollgeschwindigkeit (in Sekunden)",
				"reverse": "In andere Richtung scrollen"
			},
			"_birthdayFollowings": {
				"period": "Dauer"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "Es gibt Dateien, die nicht hochgeladen wurden. Möchtest du diese verwerfen und das Formular schließen?",
			"uploaderTip": "Die Datei wurde noch nicht hochgeladen. Über das Dateimenü kannst du sie umbenennen, das Bild zuschneiden, ein Wasserzeichen hinzufügen, komprimieren usw. Die Datei wird automatisch hochgeladen, wenn du eine Notiz veröffentlichst.",
			"showHowToUse": "Formularbeschreibung anzeigen",
			"_howToUse": {
				"content_title": "Dieser Text",
				"content_description": "Bitte geben Sie den Inhalt ein, den Sie veröffentlichen möchten.",
				"toolbar_title": "Symbolleiste",
				"toolbar_description": "Sie können Dateien oder Umfragen anhängen, Anmerkungen und Hashtags festlegen sowie Emojis und Erwähnungen einfügen.",
				"account_title": "Profilmenü",
				"account_description": "Du kannst das Konto wechseln, von dem du postest, und dir eine Liste der im Konto gespeicherten Entwürfe und geplanten Beiträge anzeigen lassen.",
				"visibility_title": "Sichtbarkeit",
				"visibility_description": "Sie können den Umfang festlegen, in dem die Notizen veröffentlicht werden.",
				"menu_title": "Menü",
				"menu_description": "Sie können außerdem weitere Aktionen durchführen, z. B. als Entwurf speichern, das Posten planen oder Reaktionen einstellen.",
				"submit_title": "Senden-Button",
				"submit_description": "Du kannst die Notiz posten. Du kannst sie auch mit Strg + Enter / Cmd + Enter posten."
			}
		},
		"_notification": {
			"scheduledNotePostFailed": "Veröffentlichen der geplanten Notiz fehlgeschlagen",
			"_types": {
				"scheduledNotePostFailed": "Der geplante Beitrag ist fehlgeschlagen."
			}
		},
		"_deck": {
			"showHowToUse": "Siehe dir die UI-Beschreibung an.",
			"_howToUse": {
				"addColumn_title": "Spalte hinzufügen",
				"addColumn_description": "Sie können den Spaltentyp auswählen und hinzufügen.",
				"settings_title": "UI-Einstellungen",
				"settings_description": "Sie können die detaillierten Einstellungen der Deck-UI vornehmen.",
				"switchProfile_title": "Profil wechseln",
				"switchProfile_description": "Das UI-Layout kann als Profil gespeichert werden, sodass du jederzeit zwischen den Profilen wechseln kannst."
			},
			"_columns": {
				"clip": "Clip erstellen"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "Warteschlange leeren",
			"promoteQueue": "Warteschlange erneut ausführen"
		},
		"_fileViewer": {
			"usage": "Nutzung"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "URL-Vorschaubilder ausblenden",
				"description": "URL-Vorschaubilder werden nicht mehr geladen."
			},
			"_disableUrlPreview": {
				"title": "URL-Vorschau deaktivieren",
				"description": "Deaktiviert die URL-Vorschaufunktion. Anders als bei reinen Vorschaubildern wird dadurch das Laden der verlinkten Informationen selbst reduziert."
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "Umleitung von URL-Vorschauen erlauben",
			"allowRedirectDescription": "Wenn für eine URL eine Umleitung festgelegt ist, kann diese Funktion aktiviert werden, um der Umleitung zu folgen und eine Vorschau des umgeleiteten Inhalts anzuzeigen. Die Deaktivierung spart Serverressourcen, aber der Inhalt des Weiterleitungsziels wird nicht angezeigt."
		},
		"_bootErrors": {
			"otherOption4": "Misskey im abgesicherten Modus starten"
		},
		"_serverSetupWizard": {
			"installCompleted": "Die Installation von Misskey ist abgeschlossen!",
			"firstCreateAccount": "Erstelle zunächst ein Administratorkonto.",
			"accountCreated": "Ein Administratorkonto wurde angelegt!",
			"serverSetting": "Servereinstellungen",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "Mit diesem Assistenten lässt sich die optimale Serverkonfiguration leicht einrichten.",
			"settingsYouMakeHereCanBeChangedLater": "Die Einstellungen hier können später geändert werden.",
			"howWillYouUseMisskey": "Wie wirst du Misskey verwenden?",
			"_use": {
				"single": "Ein-Personen-Server",
				"single_description": "Verwende den Server alleine als deinen eigenen.",
				"single_youCanCreateMultipleAccounts": "Bei Bedarf können mehrere Konten eingerichtet werden, auch wenn es sich um einen Ein-Personen-Server handelt.",
				"group": "Gruppenserver",
				"group_description": "Lade andere vertrauenswürdige Benutzer ein und verwende es mit mehreren Personen.",
				"open": "Offener Server",
				"open_description": "Registrierung für alle öffnen."
			},
			"openServerAdvice": "Die Aufnahme einer unbestimmten Anzahl von Nutzern birgt Risiken. Es wird empfohlen, mit einem zuverlässigen Moderationssystem zu arbeiten, um eventuell auftretende Probleme behandeln zu können.",
			"openServerAntiSpamAdvice": "Große Sorgfalt muss auch auf die Sicherheit gelegt werden, z. B. durch die Aktivierung von Anti-Bot-Funktionen wie reCAPTCHA, um sicherzustellen, dass der Server nicht zum Verbreiten von Spam genutzt wird.",
			"howManyUsersDoYouExpect": "Mit wie vielen Benutzern rechnest du?",
			"_scale": {
				"small": "Weniger als 100 (kleiner Maßstab)",
				"medium": "Mehr als 100 und weniger als 1000 Benutzer (mittelgroß)",
				"large": "Mehr als 1000 (großer Maßstab)"
			},
			"largeScaleServerAdvice": "Für große Server sind unter Umständen fortgeschrittene Kenntnisse erforderlich, z. B. Lastverteilung und Datenbankreplikation.",
			"doYouConnectToFediverse": "Mit dem Fediverse verbinden?",
			"doYouConnectToFediverse_description1": "Bei Anschluss an ein Netz von verteilten Servern (Fediverse) können Inhalte mit anderen Servern ausgetauscht werden.",
			"doYouConnectToFediverse_description2": "Die Verbindung mit dem Fediverse wird auch als „Föderation“ bezeichnet.",
			"youCanConfigureMoreFederationSettingsLater": "Erweiterte Einstellungen, wie z. B. die Angabe von föderierbaren Servern, können später vorgenommen werden.",
			"remoteContentsCleaning": "Automatische Bereinigung von Remote-Inhalten",
			"remoteContentsCleaning_description": "Wenn Sie eine Föderation durchführen, empfangen Sie fortlaufend viele Inhalte. Wenn Sie die automatische Bereinigung aktivieren, werden Remote-Inhalte, deren bestimmter Zeitraum abgelaufen ist, automatisch vom Server gelöscht, wodurch Speicherplatz eingespart werden kann.",
			"adminInfo": "Administrator-Informationen",
			"adminInfo_description": "Legt die Administrator-Informationen fest, die für den Empfang von Anfragen verwendet werden.",
			"adminInfo_mustBeFilled": "Dies ist auf einem offenen Server oder bei aktivierter Föderation erforderlich.",
			"followingSettingsAreRecommended": "Die folgenden Einstellungen werden empfohlen",
			"applyTheseSettings": "Diese Einstellungen anwenden",
			"skipSettings": "Konfiguration überspringen",
			"settingsCompleted": "Einrichtung abgeschlossen!",
			"settingsCompleted_description": "Vielen Dank für deine Zeit. Jetzt, wo alles fertig ist, kannst du den Server sofort benutzen.",
			"settingsCompleted_description2": "Detaillierte Servereinstellungen können über die „Systemsteuerung“ vorgenommen werden.",
			"donationRequest": "Spendenaufruf",
			"_donationRequest": {
				"text1": "Misskey ist eine freie Software, die von Freiwilligen entwickelt wird.",
				"text2": "Wir würden uns über deine Unterstützung freuen, damit wir dieses Projekt auch in Zukunft weiterentwickeln können.",
				"text3": "Für Unterstützer gibt es auch besondere Vorteile!"
			}
		},
		"_uploader": {
			"editImage": "Bild bearbeiten",
			"compressedToX": "Komprimiert zu {x}",
			"savedXPercent": "{x}% gespart",
			"abortConfirm": "Einige Dateien wurden nicht hochgeladen. Möchtest du den Vorgang abbrechen?",
			"doneConfirm": "Einige Dateien wurden nicht hochgeladen. Möchtest du den Vorgang fortsetzen?",
			"maxFileSizeIsX": "Die maximale Dateigröße, die hochgeladen werden kann, beträgt {x}.",
			"allowedTypes": "Hochladbare Dateitypen",
			"tip": "Die Datei ist noch nicht hochgeladen worden. In diesem Dialog kannst du die Datei vor dem Hochladen anzeigen, umbenennen, komprimieren und zuschneiden. Wenn du fertig bist, klicke auf „Hochladen“, um den Upload zu starten."
		},
		"_clientPerformanceIssueTip": {
			"title": "Wenn du das Gefühl hast, dass der Akku sich schnell entlädt.",
			"makeSureDisabledAdBlocker": "Deaktiviere deinen Adblocker",
			"makeSureDisabledAdBlocker_description": "Adblocker können die Leistung beeinträchtigen; vergewissere dich, ob in deinem Betriebssystem, Browser oder deinen Add-ons Adblocker aktiviert sind.",
			"makeSureDisabledCustomCss": "Benutzerdefiniertes CSS deaktivieren",
			"makeSureDisabledCustomCss_description": "Das Überschreiben von Stilen kann die Leistung beeinträchtigen. Stelle daher sicher, dass du kein benutzerdefiniertes CSS oder Erweiterungen aktiviert hast, die Stile überschreiben.",
			"makeSureDisabledAddons": "Erweiterungen deaktivieren",
			"makeSureDisabledAddons_description": "Einige Erweiterungen können das Verhalten des Clients stören und die Leistung beeinträchtigen. Deaktiviere die Browser-Erweiterungen und prüfe, ob sich die Situation dadurch verbessert."
		},
		"_clip": {
			"tip": "Clips sind eine Funktion, mit der du Notizen gruppieren kannst."
		},
		"_userLists": {
			"tip": "Es können Listen mit beliebigen Benutzern erstellt werden. Die erstellte Liste kann als eigene Chronik angezeigt werden."
		},
		"watermark": "Wasserzeichen",
		"defaultPreset": "Standard-Voreinstellungen",
		"_watermarkEditor": {
			"tip": "Dem Bild kann ein Wasserzeichen, z. B. eine Quellenangabe, hinzugefügt werden.",
			"quitWithoutSaveConfirm": "Nicht gespeicherte Änderungen verwerfen?",
			"driveFileTypeWarn": "Diese Datei wird nicht unterstützt",
			"driveFileTypeWarnDescription": "Bilddatei auswählen",
			"title": "Wasserzeichen bearbeiten",
			"cover": "Alles bedecken",
			"repeat": "Wiederholen",
			"preserveBoundingRect": "So einstellen, dass beim Drehen nichts herausragt",
			"opacity": "Transparenz",
			"scale": "Größe",
			"text": "Text",
			"qr": "QR-Code",
			"position": "Position",
			"margin": "Abstand",
			"type": "Art",
			"image": "Bilder",
			"advanced": "Fortgeschritten",
			"angle": "Winkel",
			"stripe": "Streifen",
			"stripeWidth": "Linienbreite",
			"stripeFrequency": "Linienanzahl",
			"polkadot": "Punktmuster",
			"checker": "Prüfer",
			"polkadotMainDotOpacity": "Deckkraft des Hauptpunktes",
			"polkadotMainDotRadius": "Größe des Hauptpunktes",
			"polkadotSubDotOpacity": "Deckkraft des Unterpunktes",
			"polkadotSubDotRadius": "Größe des Unterpunktes",
			"polkadotSubDotDivisions": "Anzahl der Unterpunkte",
			"leaveBlankToAccountUrl": "Wenn Sie es leer lassen, wird das Profilbild des Kontos verwendet.",
			"failedToLoadImage": "Bild konnte nicht geladen werden"
		},
		"_imageEffector": {
			"title": "Effekte",
			"addEffect": "Effekte hinzufügen",
			"discardChangesConfirm": "Änderungen verwerfen und beenden?",
			"failedToLoadImage": "Bild konnte nicht geladen werden",
			"_fxs": {
				"chromaticAberration": "Chromatische Abweichung",
				"glitch": "Glitch",
				"mirror": "Spiegeln",
				"invert": "Farben umkehren",
				"grayscale": "Schwarzweiß",
				"blur": "Verwischen",
				"pixelate": "Verpixeln",
				"colorAdjust": "Farbkorrektur",
				"colorClamp": "Farbkomprimierung",
				"colorClampAdvanced": "Farbkomprimierung (erweitert)",
				"distort": "Verzerrung",
				"threshold": "inarisierun",
				"zoomLines": "Konzentrationslinien",
				"stripe": "Streifen",
				"polkadot": "Punktmuster",
				"checker": "Prüfer",
				"blockNoise": "Blockrauschen",
				"tearing": "Tearing",
				"fill": "Ausfüllen"
			},
			"_fxProps": {
				"angle": "Winkel",
				"scale": "Größe",
				"size": "Größe",
				"radius": "Radius",
				"samples": "Stichprobengröße",
				"offset": "Position",
				"color": "Farbe",
				"opacity": "Transparenz",
				"normalize": "Normalisierung",
				"amount": "Menge",
				"lightness": "Erhellen",
				"contrast": "Kontrast",
				"hue": "Farbton",
				"brightness": "Helligkeit",
				"saturation": "Sättigung",
				"max": "Maximum",
				"min": "Minimum",
				"direction": "Richtung",
				"phase": "Sättigung",
				"frequency": "Häufigkeit",
				"strength": "Stärke",
				"glitchChannelShift": "Verschiebung",
				"seed": "Seed-Wert",
				"redComponent": "Rot-Anteil",
				"greenComponent": "Grün-Anteil",
				"blueComponent": "Blau-Anteil",
				"threshold": "Schwellenwert",
				"centerX": "Zentrum X",
				"centerY": "Zentrum Y",
				"zoomLinesMaskSize": "Mitteldurchmesser",
				"circle": "Kreisförmig"
			}
		},
		"drafts": "Entwurf",
		"_drafts": {
			"select": "Entwurf auswählen",
			"cannotCreateDraftAnymore": "Die Anzahl der Entwürfe, die erstellt werden können, wurde überschritten.",
			"cannotCreateDraft": "Mit diesem Inhalt kann kein Entwurf erstellt werden.",
			"delete": "Entwurf löschen",
			"deleteAreYouSure": "Entwurf löschen?",
			"noDrafts": "Keine Entwürfe",
			"replyTo": "Antwort an {user}",
			"quoteOf": "Zitat von {user}s Notiz",
			"postTo": "Beitrag im {channel}",
			"saveToDraft": "Als Entwurf speichern",
			"restoreFromDraft": "Aus Entwurf wiederherstellen",
			"restore": "Wiederherstellen",
			"listDrafts": "Liste der Entwürfe",
			"schedule": "Beitragsplanung",
			"listScheduledNotes": "Liste der geplanten Beiträge",
			"cancelSchedule": "Reservierung stornieren"
		},
		"qr": "QR-Code",
		"_qr": {
			"showTabTitle": "Anzeigeart",
			"readTabTitle": "Auslesen",
			"shareTitle": "{name} {acct}",
			"shareText": "Bitte folge mir im Fediverse!",
			"chooseCamera": "Kamera auswählen",
			"cannotToggleFlash": "Blitzauswahl nicht möglich",
			"turnOnFlash": "Blitz einschalten",
			"turnOffFlash": "Blitz ausschalten",
			"startQr": "QR-Code-Leser starten",
			"stopQr": "QR-Code-Leser stoppen",
			"noQrCodeFound": "QR-Code wurde nicht gefunden",
			"scanFile": "Gerätebilder scannen",
			"raw": "Text",
			"mfm": "MFM"
		}
	},
	"el-GR": {
		"widgets": "Μαραφέτια",
		"_imageEditing": {
			"_vars": {
				"filename": "Όνομα αρχείου"
			}
		},
		"_visibility": {
			"specified": "Απευθείας σημειώματα"
		},
		"_deck": {
			"_columns": {
				"clip": "Κλιπ",
				"direct": "Απευθείας σημειώματα"
			}
		},
		"_watermarkEditor": {
			"image": "Εικόνες"
		}
	},
	"fr-FR": {
		"reset": "Réinitialiser",
		"copyRemoteLink": "Copier le lien de la note",
		"cancelFollowRequestConfirm": "Est-te vous sur de vouloir annuler la demande de suivi de {name} ?",
		"rejectFollowRequestConfirm": "Refuser la demande de suivi de {name} ?",
		"renoteToChannel": "Renoter sur le canal",
		"renoteToOtherChannel": "Renoter sur un autre canal",
		"selectClip": "Sélectionnez un clip",
		"chooseServerOnMisskeyHub": "Choisir le serveur sur Misskey Hub",
		"specifyServerHost": "Spécfier le domaine du serveur directement",
		"inputHostName": "Entrez le domaine",
		"mediaSilenceThisInstance": "Mettre les médias de cette instance en sourdine",
		"softwareName": "Nom du logiciel",
		"mediaSilencedInstances": "Instances dont les médias sont mis en sourdine",
		"mediaSilencedInstancesDescription": "Liste des noms de serveurs où vous voulez que les médias soient silencieux, séparés par un retour à la ligne.\nTous les comptes des instances listées seront considérés comme sensibles, et ne peuvent pas utilisés d'émojis personnalisés. Ceci n'affectera pas les serveurs bloquées.",
		"federationAllowedHosts": "Serveurs qui autorisent la fédération",
		"federationAllowedHostsDescription": "Configurez les domaines des instances autorisées à se joindre à la fédération, séparés par des sauts de ligne.",
		"preprocessing": "Tout se prépare…",
		"uploadNFiles": "Téléverser {n} fichiers",
		"readAllChatMessages": "Marquer tous les messages comme lus",
		"startChat": "Envoyer un message",
		"newNote": "Nouvelle Note",
		"renoteDetails": "Détails de la Renote",
		"showMutedWord": "Afficher les mots masqués",
		"cannotPreview": "Aperçu d'URL échoué",
		"custom": "Personnalisé",
		"collapseRenotesDescription": "Réduire les notes que vous avez renoté ou déjà réagi.",
		"lookupConfirm": "Voulez-vous effectuer la recherche ?",
		"inMinutes": "min",
		"inDays": "j",
		"createUserSpecifiedNote": "Créer une note directe",
		"widgets": "Widgets",
		"presets": "Préréglage",
		"viewRenotedChannel": "Afficher le canal de la Renote",
		"previewingThemeRestore": "Restaurer",
		"_imageEditing": {
			"_vars": {
				"filename": "Nom du fichier"
			}
		},
		"_imageFrameEditor": {
			"header": "Entête",
			"font": "Police de caractères",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		},
		"_role": {
			"_options": {
				"canCreateChannel": "Créer un canal"
			}
		},
		"_displayOfSensitiveMedia": {
			"respect": "Cacher les médias marqués comme sensibles",
			"ignore": "Afficher les médias marqués comme sensibles"
		},
		"_widgetOptions": {
			"height": "Hauteur",
			"_button": {
				"colored": "Coloré"
			},
			"_clock": {
				"size": "Taille"
			},
			"_birthdayFollowings": {
				"period": "Durée"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Visibilité",
				"menu_title": "Menu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Clip"
			}
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "Cacher les aperçus des liens",
				"description": "Les miniatures d'aperçu des liens ne seront plus chargés."
			}
		},
		"_remoteLookupErrors": {
			"_federationNotAllowed": {
				"title": "Impossible de communiquer avec ce serveur"
			}
		},
		"_watermarkEditor": {
			"driveFileTypeWarn": "Ce fichier n'est pas pris en charge",
			"opacity": "Transparence",
			"scale": "Taille",
			"text": "Texte",
			"position": "Position",
			"type": "Type",
			"image": "Images",
			"advanced": "Avancé",
			"angle": "Angle"
		},
		"_imageEffector": {
			"_fxProps": {
				"angle": "Angle",
				"scale": "Taille",
				"size": "Taille",
				"offset": "Position",
				"color": "Couleur",
				"opacity": "Transparence",
				"lightness": "Clair"
			}
		},
		"_qr": {
			"showTabTitle": "Affichage",
			"raw": "Texte"
		}
	},
	"ja-JP": {
		"cancelFollowRequestConfirm": "{name}へのフォロー申請をキャンセルしますか？",
		"rejectFollowRequestConfirm": "{name}からのフォロー申請を拒否しますか？",
		"selectClip": "クリップを選択",
		"preprocessing": "準備中",
		"uploadNFiles": "{n}個のファイルをアップロード",
		"readAllChatMessages": "すべてのメッセージを既読にする",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "「{x}」がオンになっています。同期をオフにして手動でモードを切り替えますか？",
		"unselectFolder": "フォルダーの選択を解除",
		"dropHereToUpload": "ここにファイルをドロップしてアップロード",
		"uploadFolderDeletionConfirm": "このフォルダは既定アップロード先に指定されています。削除すると、既定アップロード先は解除され、ファイルはルートにアップロードされます。",
		"showMediaListByGridInWideArea": "画面幅が広いときはメディアリストを横並びで表示する",
		"newNote": "新しいノート",
		"notificationSoundSettings": "通知音の設定",
		"pakki": "Pakki",
		"removeFromAntenna": "このアンテナから削除",
		"removeNoteFromAntennaConfirm": "「{name}」からこのノートを削除しますか？",
		"disableShowingAnimatedImages_caption": "この設定に関わらずアニメーション画像が再生されないときは、ブラウザ・OSのアクセシビリティ設定や省電力設定等が干渉している場合があります。",
		"needToRestartServerToApply": "反映にはサーバーの再起動が必要です。",
		"cannotUploadBecauseUnallowedFileType": "許可されていないファイル種別のためアップロードできません。",
		"cannotUploadBecauseNoSuchFolder": "アップロード先のフォルダが見つかりません。既定アップロード先の設定を確認してください。",
		"pleaseAllowPushNotification": "ブラウザの通知設定を許可してください",
		"browserPushNotificationDisabled": "通知の送信権限の取得に失敗しました",
		"browserPushNotificationDisabledDescription": "{serverName}から通知を送信する権限がありません。ブラウザの設定から通知を許可して再度お試しください。",
		"cannotPreview": "プレビューできません",
		"custom": "カスタム",
		"usersSearchNotAvailable": "ユーザー検索は利用できません。",
		"showRoleBadgesOfRemoteUsers": "リモートユーザーに付与したロールバッジを表示する",
		"notifyUsers": "投稿通知を設定したユーザー",
		"emailVerificationFailedError": "メールアドレスの確認中に問題が発生しました。リンクの有効期限が切れている可能性があります。",
		"cannotSelectSensitiveMedia": "センシティブなメディアは選択できません",
		"cannotSelectSensitiveMediaDescription": "自分でセンシティブ設定を行っていないのにこのエラーが出ている場合、自動判定によりセンシティブなメディアとされている可能性があります。\nサーバーの規則に照らして不要な場合は、ファイルのセンシティブ設定を解除してもう一度お試しください。",
		"driveFileSelectionLimitReached": "一度に選択できるファイルは{max}件までです",
		"draft": "下書き",
		"draftsAndScheduledNotes": "下書きと予約投稿",
		"preferenceSyncConflictChoiceMerge": "統合する",
		"advice": "アドバイス",
		"realtimeMode": "リアルタイムモード",
		"turnItOn": "オンにする",
		"turnItOff": "オフにする",
		"emojiMute": "絵文字ミュート",
		"emojiUnmute": "絵文字ミュート解除",
		"muteX": "{x}をミュート",
		"unmuteX": "{x}のミュートを解除",
		"abort": "中止",
		"tip": "ヒントとコツ",
		"redisplayAllTips": "全ての「ヒントとコツ」を再表示",
		"hideAllTips": "全ての「ヒントとコツ」を非表示",
		"defaultImageCompressionLevel": "デフォルトの画像圧縮度",
		"defaultImageCompressionLevel_description": "低くすると画質を保てますが、ファイルサイズは増加します。<br>高くするとファイルサイズを減らせますが、画質は低下します。",
		"defaultCompressionLevel": "デフォルトの圧縮度",
		"defaultCompressionLevel_description": "低くすると品質を保てますが、ファイルサイズは増加します。<br>高くするとファイルサイズを減らせますが、品質は低下します。",
		"inMinutes": "分",
		"inDays": "日",
		"safeModeEnabled": "セーフモードが有効です",
		"pluginsAreDisabledBecauseSafeMode": "セーフモードが有効なため、プラグインはすべて無効化されています。",
		"customCssIsDisabledBecauseSafeMode": "セーフモードが有効なため、カスタムCSSは適用されていません。",
		"themeIsDefaultBecauseSafeMode": "セーフモードが有効な間はデフォルトのテーマが使用されます。セーフモードをオフにすると元に戻ります。",
		"thankYouForTestingBeta": "ベータ版の検証にご協力いただきありがとうございます！",
		"createUserSpecifiedNote": "ユーザー指定ノートを作成",
		"scheduleToPostOnX": "{x}に投稿を予約します",
		"scheduledToPostOnX": "{x}に投稿が予約されています",
		"schedule": "予約",
		"scheduled": "予約",
		"widgets": "ウィジェット",
		"deviceInfo": "デバイス情報",
		"deviceInfoDescription": "技術的なお問い合わせの際に、以下の情報を併記すると問題の解決に役立つことがあります。",
		"youAreAdmin": "あなたは管理者です",
		"frame": "フレーム",
		"presets": "プリセット",
		"zeroPadding": "ゼロ埋め",
		"nothingToConfigure": "設定項目はありません",
		"viewRenotedChannel": "リノート先のチャンネルを見る",
		"previewingTheme": "テーマのプレビュー中",
		"previewingThemeRestore": "元に戻す",
		"accessToken": "アクセストークン",
		"chooseEmojiPalette": "絵文字パレットを選択",
		"addToEmojiPalette": "絵文字パレットに追加",
		"emojiPaletteAlreadyAddedConfirm": "この絵文字はすでにこの絵文字パレットに含まれています。追加しなおしますか？",
		"append": "末尾に追加",
		"prepend": "先頭に追加",
		"urlPreviewSensitiveList": "サムネイルの表示を制限するURL",
		"urlPreviewSensitiveListDescription": "スペースで区切るとAND指定になり、改行で区切るとOR指定になります。スラッシュで囲むと正規表現になります。一致した場合、サムネイルが表示されなくなります。",
		"pixelatedZoom": "ピクセルアート拡大モード",
		"_imageEditing": {
			"_vars": {
				"caption": "ファイルのキャプション",
				"filename": "ファイル名",
				"filename_without_ext": "拡張子無しファイル名",
				"year": "撮影年",
				"month": "撮影月",
				"day": "撮影日",
				"hour": "撮影した時刻(時)",
				"minute": "撮影した時刻(分)",
				"second": "撮影した時刻(秒)",
				"camera_model": "カメラ名",
				"camera_lens_model": "レンズ名",
				"camera_mm": "焦点距離",
				"camera_mm_35": "焦点距離(35mm判換算)",
				"camera_f": "絞り",
				"camera_s": "シャッタースピード",
				"camera_iso": "ISO感度",
				"gps_lat": "緯度",
				"gps_long": "経度"
			}
		},
		"_imageFrameEditor": {
			"title": "フレームの編集",
			"tip": "画像にフレームやメタデータを含んだラベルを追加して装飾できます。",
			"header": "ヘッダー",
			"footer": "フッター",
			"borderThickness": "フチの幅",
			"borderRadius": "角丸",
			"labelThickness": "ラベルの幅",
			"labelScale": "ラベルのスケール",
			"centered": "中央揃え",
			"captionMain": "キャプション(大)",
			"captionSub": "キャプション(小)",
			"availableVariables": "利用可能な変数",
			"withQrCode": "二次元コード",
			"backgroundColor": "背景色",
			"textColor": "文字色",
			"font": "フォント",
			"fontSerif": "セリフ",
			"fontSansSerif": "サンセリフ",
			"quitWithoutSaveConfirm": "保存せずに終了しますか？",
			"failedToLoadImage": "画像の読み込みに失敗しました"
		},
		"_compression": {
			"_quality": {
				"high": "高品質",
				"medium": "中品質",
				"low": "低品質"
			},
			"_size": {
				"large": "サイズ大",
				"medium": "サイズ中",
				"small": "サイズ小"
			}
		},
		"_order": {
			"newest": "新しい順",
			"oldest": "古い順"
		},
		"_chat": {
			"youAreNotAMemberOfThisRoomButInvited": "あなたはこのグループの参加者ではありませんが、招待が届いています。参加するには、招待を承認してください。",
			"doYouAcceptInvitation": "招待を承認しますか？"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "高品質な画像のプレースホルダを表示",
			"uiAnimations": "UIのアニメーション",
			"realtimeMode_description": "サーバーと接続を確立し、リアルタイムでコンテンツを更新します。通信量とバッテリーの消費が多くなる場合があります。",
			"contentsUpdateFrequency": "コンテンツの取得頻度",
			"contentsUpdateFrequency_description": "高いほどリアルタイムにコンテンツが更新されますが、パフォーマンスが低下し、通信量とバッテリーの消費が多くなります。",
			"contentsUpdateFrequency_description2": "リアルタイムモードがオンのときは、この設定に関わらずリアルタイムでコンテンツが更新されます。",
			"showUrlPreview": "URLプレビューを表示する",
			"showAvailableReactionsFirstInNote": "利用できるリアクションを先頭に表示",
			"showPageTabBarBottom": "ページのタブバーを下部に表示",
			"emojiPaletteBanner": "絵文字ピッカーに固定表示するプリセットをパレットとして登録したり、ピッカーの表示方法をカスタマイズしたりできます。",
			"enableAnimatedImages": "アニメーション画像を有効にする",
			"settingsPersistence_title": "設定の永続化",
			"settingsPersistence_description1": "設定の永続化を有効にすると、設定情報が失われるのを防止できます。",
			"settingsPersistence_description2": "環境によっては有効化できない場合があります。",
			"autoplayEmbededPlayerOfUrlPreview": "URLプレビューの埋め込みプレイヤーを自動再生",
			"expandUrlPreviewAutomatically": "URLプレビューを自動展開"
		},
		"_preferencesProfile": {
			"shareSameProfileBetweenDevicesIsNotRecommended": "複数のデバイスで同一のプロファイルを共有することは推奨しません。",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "複数のデバイスで同期したい設定項目が存在する場合は、個別に「複数のデバイスで同期」オプションを有効にしてください。"
		},
		"_preferencesBackup": {
			"forceBackup": "設定の強制バックアップ"
		},
		"_followApproval": {
			"groupTitle": "フォロー承認",
			"inactiveDescription": "すべてのフォローが承認制になるため、期間による設定は適用されません。フォローの承認制を解除すると、以下の設定が再び適用されます。",
			"title": "新しいアカウントからのフォローを承認制にする",
			"autoAcceptDescription": "フォローを承認制にしている場合や、新しいアカウントからのフォローを保留する場合にも、あなたがフォローしている相手は自動承認します。",
			"description": "指定した期間が経過していない相手からのフォローを、フォローリクエストとして保留します。既存のフォロワーには影響しません。フォローしている相手の自動承認が有効な場合、その相手は自動承認されます。",
			"local": "ローカルユーザーからのフォロー",
			"localDescription": "このサーバーでのアカウント作成からの期間で判定します。",
			"remote": "リモートユーザーからのフォロー",
			"remoteDescription": "相手のサーバーでの作成日時ではなく、このサーバーが初めてそのアカウントを認識してからの期間で判定します。",
			"useDefault": "既定値を使う（現在は無効）",
			"custom": "期間を指定する",
			"period": "承認が必要な期間",
			"unit": "単位",
			"invalidPeriod": "期間が正しくありません。1秒以上の期間を、指定できる範囲内で入力してください。"
		},
		"_announcement": {
			"autoArchiveAt": "自動アーカイブ日時",
			"autoArchiveAtDescription": "指定した日時を過ぎると、このお知らせは自動的にアーカイブされます。空欄の場合は自動的にアーカイブされません。",
			"autoArchiveAtMustBeInFuture": "自動アーカイブ日時には現在より後の日時を指定してください。"
		},
		"_serverSettings": {
			"remoteNotesCleaning": "リモート投稿の自動クリーニング",
			"remoteNotesCleaning_description": "有効にすると、一定期間経過したリモートの投稿を定期的にクリーンアップしてデータベースの肥大化を抑制します。",
			"remoteNotesCleaningMaxProcessingDuration": "最大クリーニング処理継続時間",
			"remoteNotesCleaningExpiryDaysForEachNotes": "最低ノート保持日数",
			"singleUserMode": "お一人様モード",
			"singleUserMode_description": "このサーバーを利用するのが自分だけの場合、このモードを有効にすることで動作が最適化されます。",
			"signToActivityPubGet": "GETリクエストに署名する",
			"signToActivityPubGet_description": "通常は有効にしてください。連合の通信に関する問題がある場合に、無効にすると改善することがありますが、逆にサーバーによっては通信が不可になることがあります。",
			"proxyRemoteFiles": "リモートファイルをプロキシする",
			"proxyRemoteFiles_description": "有効にすると、リモートのファイルをプロキシして提供します。画像のサムネイル生成やユーザーのプライバシー保護に役立ちます。",
			"allowExternalApRedirect": "ActivityPub経由の照会にリダイレクトを許可する",
			"allowExternalApRedirect_description": "有効にすると、他のサーバーがこのサーバーを通して第三者のコンテンツを照会することが可能になりますが、コンテンツのなりすましが発生する可能性があります。",
			"userGeneratedContentsVisibilityForVisitor": "非利用者に対するユーザー作成コンテンツの公開範囲",
			"userGeneratedContentsVisibilityForVisitor_description": "モデレーションが行き届きにくい不適切なリモートコンテンツなどが、自サーバー経由で図らずもインターネットに公開されてしまうことによるトラブル防止などに役立ちます。",
			"userGeneratedContentsVisibilityForVisitor_description2": "サーバーで受信したリモートのコンテンツを含め、サーバー内の全てのコンテンツを無条件でインターネットに公開することはリスクが伴います。特に、分散型の特性を知らない閲覧者にとっては、リモートのコンテンツであってもサーバー内で作成されたコンテンツであると誤って認識してしまう可能性があるため、注意が必要です。",
			"restartServerSetupWizardConfirm_title": "サーバーの初期設定ウィザードをやり直しますか？",
			"restartServerSetupWizardConfirm_text": "現在の一部の設定はリセットされます。",
			"entrancePageStyle": "エントランスページのスタイル",
			"showTimelineForVisitor": "タイムラインを表示する",
			"showActivitiesForVisitor": "アクティビティを表示する",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "全て公開",
				"localOnly": "ローカルコンテンツのみ公開し、リモートコンテンツは非公開",
				"none": "全て非公開"
			}
		},
		"_role": {
			"_options": {
				"canEditNote": "ノートの編集",
				"maxFileSize_caption": "リバースプロキシやCDNなど、前段で別の設定値が存在する場合があります。",
				"maxFileSize_caption2": "サーバー全体の最大ファイルサイズ設定は {max} です。これより大きいファイルをアップロードできるようにするには、Misskeyの設定ファイルからこの設定を緩和してください。",
				"canSearchUsers": "ユーザー検索の利用",
				"canCreateChannel": "チャンネルの作成",
				"uploadableFileTypes": "アップロード可能なファイル種別",
				"uploadableFileTypes_caption": "MIMEタイプを指定します。改行で区切って複数指定できるほか、アスタリスク(*)でワイルドカード指定できます。(例: image/*)",
				"uploadableFileTypes_caption2": "ファイルによっては種別を判定できないことがあります。そのようなファイルを許可する場合は {x} を指定に追加してください。",
				"noteDraftLimit": "サーバーサイドのノートの下書きの作成可能数",
				"scheduledNoteLimit": "予約投稿の同時作成可能数",
				"watermarkAvailable": "ウォーターマーク機能の使用可否"
			}
		},
		"_sensitiveMediaDetection": {
			"externalServiceInfo": "センシティブメディアの判定は外部サービス (sensitive-detector) に分離されました。この機能を利用するには、別途サイドカーサービスをセットアップし、下記の接続先を設定する必要があります。接続先が未設定の場合、判定は行われません (非センシティブ扱い)。",
			"apiUrl": "判定サービスの接続先URL",
			"apiUrlDescription": "sensitive-detector サービスのベースURL (例: http://localhost:3009)。プライベートネットワーク上のサービスに接続する場合は、設定ファイルの allowedPrivateNetworks で接続先ネットワークを許可してください。プロキシを使用している場合は、proxyBypassHosts も設定してください。空欄の場合、センシティブ判定は行われません。",
			"apiKey": "APIキー",
			"apiKeyDescription": "判定サービス側で認証 (Bearerトークン) を設定している場合に入力します。設定していない場合は空欄のままにしてください。",
			"timeout": "タイムアウト (ミリ秒)",
			"timeoutDescription": "判定リクエスト1回あたりのタイムアウト時間です。",
			"maxImagesPerRequest": "1リクエストあたりの最大画像数",
			"maxImagesPerRequestDescription": "動画など複数フレームを判定する際、1回のリクエストにまとめて送る画像の最大枚数です。これを超える分は分割して順次送信されます。sensitive-detector 側の maxParts 設定（デフォルト: 10）を超えないように設定してください。超えた場合、そのチャンクは全件非センシティブ扱いとなります。"
		},
		"_signup": {
			"backToRules": "ルールに戻る",
			"emailAddressOptionalInfo": "承認結果の通知を受け取るためのメールアドレスを入力できます（任意）。メールアドレスが公開されることはありません。",
			"completeRegistration": "アカウント作成を完了",
			"backToHome": "トップに戻る",
			"trySignupAgain": "新規登録をやり直す",
			"noAccountYet": "アカウントをお持ちでないですか？",
			"copyInviteLink": "招待リンクをコピー",
			"passwordGuidance": "英大文字・小文字・数字・記号を組み合わせ、長めのパスワードにするとより安全です。",
			"showPassword": "パスワードを表示",
			"hidePassword": "パスワードを隠す",
			"reasonTooLong": "1000文字以内で入力してください",
			"captchaLoadFailed": "CAPTCHAの読み込みに失敗しました。ネットワーク環境や広告ブロッカーをご確認のうえ再試行してください。",
			"homeTimelineEmptyHint": "まだフォローしているユーザーがいないか、タイムラインに表示するノートがありません。",
			"viewLocalTimeline": "ローカルタイムラインを見る",
			"_missing": {
				"invitationCode": "招待コードを入力してください",
				"username": "利用可能なユーザー名を入力してください",
				"email": "利用可能なメールアドレスを入力してください",
				"password": "パスワードを入力してください",
				"passwordRetype": "確認用パスワードが一致していません",
				"reason": "参加理由を入力してください",
				"reasonTooLong": "参加理由は1000文字以内で入力してください",
				"captcha": "CAPTCHA認証を完了してください"
			},
			"_errors": {
				"captchaFailed": "CAPTCHAの検証に失敗しました。もう一度お試しください。",
				"invitationCodeInvalid": "招待コードが正しくありません。",
				"invitationCodeUsed": "この招待コードはすでに使用されています。",
				"invitationCodeExpired": "この招待コードは有効期限が切れています。",
				"invitationCodeLocked": "この招待コードは現在仮登録で使用中です。メールを確認するか、30分後に再度お試しください。",
				"usernameUnavailable": "このユーザー名は使用できません。別のユーザー名をお試しください。",
				"emailUnavailable": "このメールアドレスは使用できません。",
				"emailSendFailed": "確認メールの送信に失敗しました。時間をおいて再度お試しください。",
				"reasonTooLong": "参加理由は1000文字以内で入力してください。",
				"linkExpired": "確認リンクの有効期限（30分）が切れています。もう一度新規登録を行ってください。",
				"linkInvalid": "確認リンクが無効か、すでに使用されています。"
			}
		},
		"_theme": {
			"copyThemeCode": "テーマコードをコピー"
		},
		"_time": {
			"month": "ヶ月"
		},
		"_permissions": {
			"write:admin:approve-user": "ユーザー登録を承認する",
			"write:admin:decline-user": "ユーザー登録を拒否する"
		},
		"_auth": {
			"alreadyAuthorized": "このアプリケーションは既にアクセスが許可されています。"
		},
		"_widgetOptions": {
			"showHeader": "ヘッダーを表示",
			"transparent": "背景を透明にする",
			"height": "高さ",
			"_button": {
				"colored": "色付き"
			},
			"_clock": {
				"size": "サイズ",
				"thickness": "針の太さ",
				"thicknessThin": "細い",
				"thicknessMedium": "普通",
				"thicknessThick": "太い",
				"graduations": "文字盤の目盛り",
				"graduationDots": "ドット",
				"graduationArabic": "アラビア数字",
				"fadeGraduations": "目盛りをフェード",
				"sAnimation": "秒針のアニメーション",
				"sAnimationElastic": "リアル",
				"sAnimationEaseOut": "滑らか",
				"twentyFour": "24時間表示",
				"labelTime": "時刻",
				"labelTz": "タイムゾーン",
				"labelTimeAndTz": "時刻とタイムゾーン",
				"timezone": "タイムゾーン",
				"showMs": "ミリ秒を表示",
				"showLabel": "ラベルを表示"
			},
			"_jobQueue": {
				"sound": "音を鳴らす"
			},
			"_rss": {
				"url": "RSSフィードのURL",
				"refreshIntervalSec": "更新間隔(秒)",
				"maxEntries": "最大表示件数"
			},
			"_rssTicker": {
				"shuffle": "表示順をシャッフル",
				"duration": "ティッカーのスクロール速度(秒)",
				"reverse": "逆方向にスクロール"
			},
			"_birthdayFollowings": {
				"period": "期間"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "アップロードされていないファイルがありますが、破棄してフォームを閉じますか？",
			"uploaderTip": "ファイルはまだアップロードされていません。ファイルのメニューから、リネームや画像のクロップ、ウォーターマークの付与、圧縮の有無などを設定できます。ファイルはノート投稿時に自動でアップロードされます。",
			"showHowToUse": "フォームの説明を表示",
			"_howToUse": {
				"content_title": "本文",
				"content_description": "投稿する内容を入力します。",
				"toolbar_title": "ツールバー",
				"toolbar_description": "ファイルやアンケートの添付、注釈やハッシュタグの設定、絵文字やメンションの挿入などが行えます。",
				"account_title": "アカウントメニュー",
				"account_description": "投稿するアカウントを切り替えたり、アカウントに保存した下書き・予約投稿を一覧できます。",
				"visibility_title": "公開範囲",
				"visibility_description": "ノートを公開する範囲の設定が行えます。",
				"menu_title": "メニュー",
				"menu_description": "下書きへの保存、投稿の予約、リアクションの設定など、その他のアクションが行えます。",
				"submit_title": "投稿ボタン",
				"submit_description": "ノートを投稿します。Ctrl + Enter / Cmd + Enter でも投稿できます。"
			}
		},
		"_notification": {
			"scheduledNotePosted": "予約ノートが投稿されました",
			"scheduledNotePostFailed": "予約ノートの投稿に失敗しました",
			"_types": {
				"scheduledNotePosted": "予約投稿が成功した",
				"scheduledNotePostFailed": "予約投稿が失敗した"
			}
		},
		"_deck": {
			"showHowToUse": "UIの説明を見る",
			"_howToUse": {
				"addColumn_title": "カラム追加",
				"addColumn_description": "カラムの種類を選んで追加できます。",
				"settings_title": "UI設定",
				"settings_description": "デッキUIの詳細設定を行えます。",
				"switchProfile_title": "プロファイル切り替え",
				"switchProfile_description": "UIのレイアウトをプロファイルとして保存し、いつでも切り替えられるようにできます。"
			},
			"_columns": {
				"clip": "クリップ"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "ジョブキューをクリア",
			"promoteQueue": "キューのジョブを再試行",
			"decline": "登録拒否"
		},
		"_fileViewer": {
			"usage": "利用"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "URLプレビューのサムネイルを非表示",
				"description": "URLプレビューのサムネイル画像が読み込まれなくなります。"
			},
			"_disableUrlPreview": {
				"title": "URLプレビューを無効化",
				"description": "URLプレビュー機能を無効化します。サムネイル画像だけと違い、リンク先の情報の読み込み自体を削減できます。"
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "プレビュー先のリダイレクトを許可",
			"allowRedirectDescription": "入力されたURLがリダイレクトされる場合に、そのリダイレクト先をたどってプレビューを表示するかどうかを設定します。無効にするとサーバーリソースの節約になりますが、リダイレクト先の内容は表示されなくなります。"
		},
		"registerApproveConfirm": "登録を承認しますか？",
		"registerApproveConfirmDescription": "この操作は取り消せません。承認後、このユーザーに登録が承認された旨が記載されたメールが送信されます。",
		"signupPendingApprovals": "アカウント登録の承認",
		"registerReason": "登録理由",
		"registerHasNotBeenApprovedYet": "サーバーへの登録はまだ承認されていません。しばらくしてから再度お試しください。登録時にメールアドレスを記入した場合は、登録が承認されたらメールでお知らせします。",
		"registerApprovalEmailRecommended": "サーバーへの登録が承認されたかどうかの通知を行うために、併せてアカウント登録にメールアドレスを必須にすることを強く推奨します。",
		"pariMisskeyAbout": "Pari Cafeで使用しているMisskeyは、オリジナル版をカスタマイズしたものです。",
		"timeTravel": "タイムトラベル",
		"timeTravelDescription": "指定した日時より前のノートを表示します。",
		"pariPlusSystemSettings": "Pari Plus!のシステム設定",
		"enableRenderingOptimization": "描画の最適化を有効にする",
		"collapsedUnexpectedLangs": "想定外の言語のノートを折りたたむ",
		"_dataRequest": {
			"label": "データのエクスポート"
		},
		"_bootErrors": {
			"otherOption4": "Misskeyをセーフモードで起動"
		},
		"_search": {
			"postFrom": "投稿日時from",
			"postTo": "投稿日時to"
		},
		"_serverSetupWizard": {
			"installCompleted": "Misskeyのインストールが完了しました！",
			"firstCreateAccount": "まずは、管理者アカウントを作成しましょう。",
			"accountCreated": "管理者アカウントが作成されました！",
			"serverSetting": "サーバーの設定",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "このウィザードで簡単に最適なサーバーの設定が行えます。",
			"settingsYouMakeHereCanBeChangedLater": "ここでの設定は、あとからでも変更できます。",
			"howWillYouUseMisskey": "Misskeyをどのように使いますか？",
			"_use": {
				"single": "お一人様サーバー",
				"single_description": "自分専用のサーバーとして、一人で使う",
				"single_youCanCreateMultipleAccounts": "お一人様サーバーとして運用する場合でも、アカウントは必要に応じて複数作成可能です。",
				"group": "グループサーバー",
				"group_description": "信頼できる他の利用者を招待して、複数人で使う",
				"open": "オープンサーバー",
				"open_description": "不特定多数の利用者を受け入れる運営を行う"
			},
			"openServerAdvice": "不特定多数の利用者を受け入れることはリスクが伴います。トラブルに対処できるよう、確実なモデレーション体制で運営することを推奨します。",
			"openServerAntiSpamAdvice": "自サーバーがスパムの踏み台にならないように、reCAPTCHAといったアンチボット機能を有効にするなど、セキュリティについても細心の注意が必要です。",
			"howManyUsersDoYouExpect": "どれくらいの人数を想定していますか？",
			"_scale": {
				"small": "100人以下 (小規模)",
				"medium": "100人以上1000人以下 (中規模)",
				"large": "1000人以上 (大規模)"
			},
			"largeScaleServerAdvice": "大規模なサーバーでは、ロードバランシングやデータベースのレプリケーションなど、高度なインフラストラクチャーの知識が必要になる場合があります。",
			"doYouConnectToFediverse": "Fediverseと接続しますか？",
			"doYouConnectToFediverse_description1": "分散型サーバーで構成されるネットワーク(Fediverse)に接続すると、他のサーバーと相互にコンテンツのやり取りが可能です。",
			"doYouConnectToFediverse_description2": "Fediverseと接続することは「連合」とも呼ばれます。",
			"youCanConfigureMoreFederationSettingsLater": "連合可能なサーバーの指定など、高度な設定も後ほど可能です。",
			"remoteContentsCleaning": "リモートコンテンツの自動クリーニング",
			"remoteContentsCleaning_description": "連合を行うと、継続して多くのコンテンツを受信します。自動クリーニングを有効にすると、一定期間経過したリモートコンテンツを自動でサーバーから削除し、ストレージを節約できます。",
			"adminInfo": "管理者情報",
			"adminInfo_description": "問い合わせを受け付けるために使用される管理者情報を設定します。",
			"adminInfo_mustBeFilled": "オープンサーバー、または連合がオンの場合は必ず入力が必要です。",
			"followingSettingsAreRecommended": "以下の設定が推奨されます",
			"applyTheseSettings": "この設定を適用",
			"skipSettings": "設定をスキップ",
			"settingsCompleted": "設定が完了しました！",
			"settingsCompleted_description": "お疲れ様でした。準備が整ったので、さっそくサーバーの使用を開始できます。",
			"settingsCompleted_description2": "詳細なサーバー設定は、「コントロールパネル」から行えます。",
			"donationRequest": "寄付のお願い",
			"_donationRequest": {
				"text1": "Misskeyは有志によって開発されている無料のソフトウェアです。",
				"text2": "今後も開発を続けられるように、よろしければぜひカンパをお願いいたします。",
				"text3": "支援者向け特典もあります！"
			}
		},
		"_uploader": {
			"editImage": "画像の編集",
			"compressedToX": "{x}に圧縮",
			"savedXPercent": "{x}%節約",
			"abortConfirm": "アップロードされていないファイルがありますが、中止しますか？",
			"doneConfirm": "アップロードされていないファイルがありますが、完了しますか？",
			"maxFileSizeIsX": "アップロード可能な最大ファイルサイズは{x}です。",
			"allowedTypes": "アップロード可能なファイル種別",
			"tip": "ファイルはまだアップロードされていません。このダイアログで、アップロード前の確認・リネーム・圧縮・クロッピングなどが行えます。準備が出来たら、「アップロード」ボタンを押してアップロードを開始できます。"
		},
		"_clientPerformanceIssueTip": {
			"title": "バッテリー消費が多いと感じたら",
			"makeSureDisabledAdBlocker": "アドブロッカーを無効にしてください",
			"makeSureDisabledAdBlocker_description": "アドブロッカーはパフォーマンスに影響を及ぼすことがあります。OSの機能やブラウザの機能・アドオンなどでアドブロッカーが有効になっていないか確認してください。",
			"makeSureDisabledCustomCss": "カスタムCSSを無効にしてください",
			"makeSureDisabledCustomCss_description": "スタイルを上書きするとパフォーマンスに影響を及ぼすことがあります。カスタムCSSや、スタイルを上書きする拡張機能が有効になっていないか確認してください。",
			"makeSureDisabledAddons": "拡張機能を無効にしてください",
			"makeSureDisabledAddons_description": "一部の拡張機能はクライアントの動作に干渉しパフォーマンスに影響を及ぼすことがあります。ブラウザの拡張機能を無効にして改善するか確認してください。"
		},
		"_clip": {
			"tip": "クリップは、ノートをまとめることができる機能です。"
		},
		"_userLists": {
			"tip": "任意のユーザーが含まれるリストを作成できます。作成したリストはタイムラインとして表示可能です。"
		},
		"watermark": "ウォーターマーク",
		"defaultPreset": "デフォルトのプリセット",
		"_watermarkEditor": {
			"tip": "画像にクレジット情報などのウォーターマークを追加できます。",
			"quitWithoutSaveConfirm": "保存せずに終了しますか？",
			"driveFileTypeWarn": "このファイルは対応していません",
			"driveFileTypeWarnDescription": "画像ファイルを選択してください",
			"title": "ウォーターマークの編集",
			"cover": "全体に被せる",
			"repeat": "敷き詰める",
			"preserveBoundingRect": "回転時はみ出ないように調整する",
			"opacity": "不透明度",
			"scale": "サイズ",
			"text": "テキスト",
			"qr": "二次元コード",
			"position": "位置",
			"margin": "マージン",
			"type": "タイプ",
			"image": "画像",
			"advanced": "高度",
			"angle": "角度",
			"stripe": "ストライプ",
			"stripeWidth": "ラインの幅",
			"stripeFrequency": "ラインの数",
			"polkadot": "ポルカドット",
			"checker": "チェッカー",
			"polkadotMainDotOpacity": "メインドットの不透明度",
			"polkadotMainDotRadius": "メインドットの大きさ",
			"polkadotSubDotOpacity": "サブドットの不透明度",
			"polkadotSubDotRadius": "サブドットの大きさ",
			"polkadotSubDotDivisions": "サブドットの数",
			"leaveBlankToAccountUrl": "空欄にするとアカウントのURLになります",
			"failedToLoadImage": "画像の読み込みに失敗しました"
		},
		"_imageEffector": {
			"title": "エフェクト",
			"addEffect": "エフェクトを追加",
			"discardChangesConfirm": "変更を破棄して終了しますか？",
			"failedToLoadImage": "画像の読み込みに失敗しました",
			"_fxs": {
				"chromaticAberration": "色収差",
				"glitch": "グリッチ",
				"mirror": "ミラー",
				"invert": "色の反転",
				"grayscale": "白黒",
				"blur": "ぼかし",
				"pixelate": "モザイク",
				"vignette": "ビネット",
				"bloom": "ブルーム",
				"colorAdjust": "色調補正",
				"colorClamp": "色の圧縮",
				"colorClampAdvanced": "色の圧縮(高度)",
				"distort": "歪み",
				"threshold": "二値化",
				"zoomLines": "集中線",
				"stripe": "ストライプ",
				"polkadot": "ポルカドット",
				"checker": "チェッカー",
				"blockNoise": "ブロックノイズ",
				"tearing": "ティアリング",
				"fill": "塗りつぶし"
			},
			"_fxProps": {
				"angle": "角度",
				"scale": "サイズ",
				"size": "サイズ",
				"radius": "半径",
				"samples": "サンプル数",
				"offset": "位置",
				"color": "色",
				"opacity": "不透明度",
				"additiveBlend": "加算合成",
				"normalize": "正規化",
				"amount": "量",
				"lightness": "明るさ",
				"contrast": "コントラスト",
				"hue": "色相",
				"brightness": "輝度",
				"saturation": "彩度",
				"max": "最大値",
				"min": "最小値",
				"direction": "方向",
				"phase": "位相",
				"frequency": "頻度",
				"strength": "強さ",
				"glitchChannelShift": "ズレ",
				"seed": "シード値",
				"redComponent": "赤色成分",
				"greenComponent": "緑色成分",
				"blueComponent": "青色成分",
				"threshold": "しきい値",
				"centerX": "中心X",
				"centerY": "中心Y",
				"density": "密度",
				"zoomLinesOutlineThickness": "線の影の太さ",
				"zoomLinesMaskSize": "中心径",
				"circle": "円形"
			}
		},
		"drafts": "下書き",
		"_drafts": {
			"select": "下書きを選択",
			"cannotCreateDraftAnymore": "下書きの作成可能数を超えています。",
			"cannotCreateDraft": "この内容では下書きを作成できません。",
			"delete": "下書きを削除",
			"deleteAreYouSure": "下書きを削除しますか？",
			"noDrafts": "下書きはありません",
			"replyTo": "{user}への返信",
			"quoteOf": "{user}のノートへの引用",
			"postTo": "{channel}への投稿",
			"saveToDraft": "下書きへ保存",
			"restoreFromDraft": "下書きから復元",
			"restore": "復元",
			"listDrafts": "下書き一覧",
			"schedule": "投稿予約",
			"listScheduledNotes": "予約投稿一覧",
			"cancelSchedule": "予約解除"
		},
		"qr": "二次元コード",
		"_qr": {
			"showTabTitle": "表示",
			"readTabTitle": "読み取る",
			"shareTitle": "{name} {acct}",
			"shareText": "Fediverseで私をフォローしてください！",
			"chooseCamera": "カメラを選択",
			"cannotToggleFlash": "ライト選択不可",
			"turnOnFlash": "ライトをオンにする",
			"turnOffFlash": "ライトをオフにする",
			"startQr": "コードリーダーを再開",
			"stopQr": "コードリーダーを停止",
			"noQrCodeFound": "QRコードが見つかりません",
			"scanFile": "端末の画像をスキャン",
			"raw": "テキスト",
			"mfm": "MFM"
		},
		"_pakki": {
			"betaNotice": "Pakki UI は現在ベータ版です。",
			"commandPalettePlaceholder": "ページ・操作を検索...",
			"openFullComposer": "詳細エディターで開く",
			"quickJump": "クイック移動",
			"noResults": "一致する項目がありません",
			"toggleTheme": "配色を切り替え",
			"wideView": "ワイド表示",
			"fullscreenEditor": "全画面で編集",
			"exitFullscreenEditor": "全画面を終了",
			"openSandbox": "サンドボックスで開く",
			"directOpen": "直接開く",
			"sandboxDetails": "スクリプトは無効です。IP アドレスはサイトに伝わります",
			"sandboxLabel": "{instance} 内で隔離して閲覧中",
			"sandboxUnavailable": "このページはサンドボックスで表示できません",
			"copyLinkFailed": "コピーできませんでした。リンクを手動でコピーしてください。",
			"preferenceSyncToggleFailed": "同期設定を変更できませんでした。もう一度お試しください。",
			"preferenceSyncSaveFailed": "この端末に保存しました。他の端末にはまだ同期されていません。",
			"expandThread": "前の投稿を読み込む",
			"cancelThreadLoad": "読み込みを中止",
			"retryThreadLoad": "前の投稿を再読み込み",
			"collapseThread": "スレッドを閉じる",
			"startConversation": "会話を作成",
			"selectParticipantsHint": "1人以上のユーザーを選択（リモート連携対応）",
			"groupNameOptional": "グループ名（ローカル複数人の場合）",
			"createGroupConfirmRemote": "外部サーバーのユーザーをローカルグループに招待することはできないため、現在のメンバーと新しい複数人メッセージを作成しますか？（過去の履歴は引き継がれません）",
			"groupMembers": "参加メンバー",
			"pendingInvitations": "保留中の招待",
			"mentionListLabel": "メンション先",
			"hapticFeedback": "触覚フィードバック",
			"hapticFeedbackHint": "対応端末で下部タブの切り替え、長押し、並べ替え、いいね、絵文字の選択時に軽く振動します。iPhone では下部タブをタップして切り替えると振動します。ノートの長押しでは振動しません。",
			"pakkiFontSetting": "フォント設定",
			"pakkiFontRcmd": "Pakki RCMD セット",
			"pakkiFontReading": "本文",
			"pakkiFontInterface": "操作",
			"pakkiFontSystemStack": "システムの欧文フォント + 和文フォント",
			"pakkiFontFallback": "指定のフォントがない場合は代替フォントを使用します。",
			"pakkiFontSample": "窓の外は小雨。レコードからは Blue in Green が流れている。",
			"pakkiFontSerif": "Pakki Serif セット",
			"pakkiFontSans": "Pakki Sans セット",
			"pakkiFontSystem": "システム標準",
			"pakkiContrastSetting": "Pakki コントラスト",
			"pakkiContrastHigh": "高",
			"pakkiContrastMedium": "中",
			"pakkiContrastLow": "低",
			"expandCollapsedNotes": "{n} 件の返信を展開",
			"expandCollapsedNotesOne": "1 件の返信を展開",
			"collapseCollapsedNotes": "{n} 件の返信を閉じる",
			"collapseCollapsedNotesOne": "1 件の返信を閉じる",
			"expandMoreBranches": "ほか {n} 件のスレッド",
			"expandMoreBranchesOne": "ほか 1 件のスレッド",
			"collapseMoreBranches": "{n} 件を閉じる",
			"collapseMoreBranchesOne": "1 件を閉じる",
			"viewBranchReplies": "このスレッドの返信 {n} 件",
			"viewBranchRepliesOne": "このスレッドの返信 1 件",
			"mediaBuffered": "{percent}% 読み込み済み",
			"mediaSeek": "シーク",
			"mediaPlay": "再生",
			"mediaPause": "一時停止",
			"mediaMute": "ミュート",
			"mediaUnmute": "ミュート解除",
			"previous": "前へ",
			"moveUp": "上に移動",
			"moveDown": "下に移動",
			"moveUpItem": "項目 {n} を上に移動",
			"moveDownItem": "項目 {n} を下に移動",
			"safeMode": "セーフモード",
			"enableStackingRouterView": "スタック型ルータービューを有効にする",
			"enableFolderPageView": "フォルダー形式のページ表示を有効にする",
			"enableWebTranslatorApi": "ブラウザー内蔵翻訳 API を有効にする",
			"axisPosition": "{axis} 位置",
			"importSource": "インポート元",
			"apiConsole": "API コンソール",
			"apiDoc": "API ドキュメント",
			"testWebhookEvent": "{event} をテスト",
			"botBadge": "Bot",
			"rawData": "Raw",
			"userSuspended": "凍結中",
			"userSilenced": "サイレンス中",
			"welcomeToMisskey": "Misskey へようこそ！",
			"testCaptchaAlt": "テスト CAPTCHA",
			"testCaptchaPassed": "テスト CAPTCHA に合格しました！",
			"testCaptchaPrompt": "CAPTCHA を通過するには「ai-chan-kawaii」と入力してください",
			"submit": "送信",
			"games": "ゲーム",
			"invalidUrl": "無効な URL",
			"adsByHost": "{host} による広告",
			"titleCopy": "{title} (コピー)",
			"apiEndpoint": "エンドポイント",
			"apiParams": "パラメーター (JSON / JSON5)",
			"apiWithCredential": "認証情報を含める",
			"apiResponse": "レスポンス",
			"notAUser": "ユーザーではありません",
			"misskeyLogoAlt": "Misskey ロゴ",
			"themeSwatchBackground": "背景 {color}",
			"themeSwatchAccent": "アクセント {color}",
			"themeSwatchText": "文字 {color}",
			"stateShown": "表示中",
			"stateHidden": "非表示",
			"playPresetOmikuji": "おみくじ",
			"playPresetQuiz": "クイズ",
			"playPresetTimelineViewer": "タイムラインビューアー",
			"pleaseSaveFirst": "先に保存してください",
			"apRequestsInboxReceived": "AP リクエスト: 受信",
			"apRequestsDeliverSucceeded": "AP リクエスト: 配信成功",
			"apRequestsDeliverFailed": "AP リクエスト: 配信失敗",
			"activeUsersHeatmap": "アクティブユーザーヒートマップ",
			"retentionRate": "継続率",
			"federationSub": "購読",
			"federationPub": "配信",
			"statusWithValue": "ステータス: {status}",
			"treasure": "お宝",
			"specialThanks": "スペシャルサンクス",
			"wellKnownResources": "Well-known リソース",
			"refreshRequested": "再取得をリクエストしました",
			"refreshMetadata": "メタデータを再取得",
			"reversiCell": "マス ({x}, {y})",
			"reversiSquare": "マス {pos}",
			"clickCookie": "クッキーをクリック",
			"cookieAlt": "クッキー",
			"clicksCount": "クリック数: {count}",
			"bubbleGameNext": "つぎ",
			"gameOver": "ゲームオーバー",
			"bubbleModeNormal": "ノーマル",
			"bubbleModeSquare": "スクエア",
			"bubbleModeYen": "円",
			"bubbleModeSweets": "スイーツ",
			"devBuild": "開発ビルド",
			"adminLastPosted": "最終投稿",
			"adminOwner": "アップロード者",
			"adminUserId": "ユーザーID",
			"adminMismatch": "入力が一致しません",
			"adminIpFirstSeen": "日付はこの IP アドレスを初めて確認した日時です。",
			"adminCopyId": "IDをコピー",
			"adminCopyJson": "JSONをコピー",
			"adminAnnouncement": "お知らせを作成",
			"adminEmoji": "絵文字を追加",
			"adminDecoration": "デコレーションを追加",
			"adminHeaders": "ヘッダー",
			"adminSelectMode": "選択モード",
			"adminSelectAll": "すべて選択",
			"adminSetCategory": "カテゴリを設定",
			"adminSetTag": "タグを設定",
			"adminAddTag": "タグを追加",
			"adminRemoveTag": "タグを削除",
			"adminSetLicense": "ライセンスを設定",
			"adminUpdatedFrom": "更新日時（開始）",
			"adminUpdatedTo": "更新日時（終了）",
			"adminFirstPage": "最初のページ",
			"adminPreviousPage": "前のページ",
			"adminNextPage": "次のページ",
			"adminLastPage": "最後のページ",
			"adminHeatmap": "ヒートマップ",
			"adminHeatmapSource": "ヒートマップのデータソース",
			"adminDeliver": "配送",
			"adminInbox": "受信",
			"adminDeliverQueue": "配送キュー",
			"adminInboxQueue": "受信キュー",
			"adminErrored": "エラーが発生したサーバー",
			"adminProcess": "処理",
			"adminWaiting": "待機中",
			"adminFailed": "失敗",
			"adminLatest": "最新",
			"adminData": "データ",
			"adminResult": "結果",
			"adminAttempts": "試行回数",
			"adminAttempt": "試行",
			"adminProgress": "進捗",
			"adminSpent": "所要時間",
			"adminProcessedAt": "処理日時",
			"adminFinishedAt": "終了日時",
			"adminFailedReason": "失敗の理由",
			"adminCreated": "作成",
			"adminProcessed": "処理済み",
			"adminRead": "読み込み",
			"adminWrite": "書き込み",
			"adminUptime": "稼働時間",
			"adminClientsBlocked": "待機中のクライアント",
			"adminClientsConnected": "接続中のクライアント",
			"adminMemoryPeak": "メモリ使用量のピーク",
			"adminMemoryTotal": "合計メモリ",
			"adminMemoryUsed": "使用中のメモリ",
			"adminInbound": "受信",
			"adminOutFail": "送信失敗",
			"adminOutSuccess": "送信成功",
			"adminApRequests": "AP リクエスト",
			"adminEmailValidation": "メールアドレスの有効性確認",
			"adminUseVerify": "Verifymail.io API を使用",
			"adminUseTrueMail": "TrueMail API を使用",
			"adminBannedDomains": "禁止メールドメイン",
			"adminBannedList": "禁止メールドメインの一覧",
			"adminLogIp": "IP アドレスを記録",
			"adminRemoteCleaning": "リモートノートの削除（試験的）",
			"adminMeasurement": "測定 ID",
			"adminAuthKey": "認証キー",
			"adminProAccount": "Pro アカウント",
			"adminTrueMailInstance": "TrueMail API インスタンス",
			"adminSetup": "サーバー設定ウィザード",
			"adminOpenSetup": "設定ウィザードを開く",
			"adminPublicKey": "公開鍵",
			"adminPrivateKey": "秘密鍵",
			"adminAccessKey": "アクセスキー",
			"adminSecretKey": "シークレットキー",
			"adminForm": "フォーム",
			"adminSize": "サイズ",
			"adminCloudflareDocs": "Cloudflare ドキュメント",
			"adminRole": "新しいロール",
			"adminSystemWebhook": "システム Webhook",
			"adminDeepL": "DeepL 翻訳",
			"adminTestEmail": "テストメール",
			"adminTestBody": "これはテストメールです。",
			"adminJobs": "ジョブ",
			"adminMime": "MIME タイプ",
			"adminPublicUrl": "公開 URL",
			"adminOriginalUrl": "元の URL",
			"adminTestCaptcha": "テスト用 CAPTCHA",
			"adminPathStyle": "パス形式の URL を強制",
			"adminClientDistribution": "クライアントと UI の分布",
			"adminUiEdition": "Web / PWA の UI 版",
			"adminAccessPlatform": "利用形態（Web / PWA / App）",
			"adminClassicVue": "クラシック Vue",
			"adminPlatformWeb": "Web",
			"adminPlatformPwa": "PWA",
			"adminPlatformApp": "App",
			"adminWindow10m": "10m",
			"adminWindow24h": "24h",
			"adminWindow7d": "7d",
			"adminDualUiUsers": "併用",
			"adminPakkiInPwa": "PWA 内の Pakki",
			"adminClientStatsFootnote": "Bot を除外 · App は Misskey / Mastodon クライアントを含む · ローカルユーザー単位で集計"
		},
		"_pwaInstall": {
			"installToHomeScreen": "Web App をインストール",
			"installGuideTitle": "Web App のインストール方法",
			"iosSafariGuide": "画面下部（iPadは上部）の共有ボタンをタップし、「ホーム画面に追加」を選択してください。",
			"iosOtherGuide": "ブラウザの共有メニューから「ホーム画面に追加」を選択するか、URLをコピーしてSafariで開いてください。",
			"androidManualGuide": "ブラウザ右上のメニュー（⋮）を開き、「アプリをインストール」または「ホーム画面に追加」を選択してください。",
			"inAppBrowserGuide": "アプリ内ブラウザからは直接インストールできません。右上のメニューからSafariや既定のブラウザで開いてください。",
			"copyUrl": "URLをコピー",
			"urlCopied": "URLをコピーしました",
			"installedSuccess": "ホーム画面に追加しました"
		},
		"editHistory": "編集履歴",
		"narrowVisibilityConfirmWarn": "公開範囲を狭めると元に戻せません。すでに連合先サーバーへ配信されたコピーには反映されない場合があります（完全に撤回するにはノートを削除してください）。続行しますか？",
		"editPollResetVotesConfirmWarn": "アンケートの選択肢または複数選択の設定を変更すると、これまでの投票はすべてリセットされます（変更前の集計結果は編集履歴に記録されます）。続行しますか？",
		"_emojiPalette": {
			"showRandomEmojis": "ランダムな絵文字を表示"
		}
	},
	"ja-KS": {
		"softwareName": "ソフトウェア名",
		"preprocessing": "準備中",
		"readAllChatMessages": "メッセージを全部読んだことにしとく",
		"startChat": "チャットを始めよか",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "「{x}」がオンになってるで。同期切って手動でモード切り替える？",
		"unselectFolder": "フォルダーの選択を解除",
		"excludeNotesInSensitiveChannel": "センシティブなチャンネルのノートは入れんとくわ",
		"newNote": "新しいノートがあるで",
		"notificationSoundSettings": "通知音の設定",
		"copiedToClipboard": "クリップボードにコピーされたで",
		"disableShowingAnimatedImages_caption": "この設定を変えてもアニメーション画像が再生されへん時は、ブラウザとかOSのアクセシビリティ設定とか省電力設定の方が悪さしてるかもしれへんで。",
		"needToRestartServerToApply": "反映にはサーバーを再起動せなあかんのよ。",
		"logoutWillClearClientData": "ログアウトするとクライアントの設定情報がブラウザから消されてまうで。再ログイン時に設定情報を復元できるようにするためには、設定の自動バックアップを有効にするとええで。",
		"cannotUploadBecauseUnallowedFileType": "許可されてへんファイル種別やからアップロードできへんっぽい。",
		"pleaseAllowPushNotification": "ブラウザの通知設定を許可してな",
		"browserPushNotificationDisabled": "通知の送信権限が取れんかったわ",
		"browserPushNotificationDisabledDescription": "今 {serverName} から通知を送るための権限が無いから、ブラウザの設定で通知を許可してもっかい試してな。",
		"cannotPreview": "プレビューできへん",
		"custom": "カスタム",
		"usersSearchNotAvailable": "ユーザーを探すことはできへんみたいや。",
		"emailVerificationFailedError": "メアド確認してたらなんか変なことなったわ。リンクの期限切れてるかもしれん。",
		"markAsSensitiveConfirm": "このメディアをきわどい扱いしときますか？",
		"unmarkAsSensitiveConfirm": "このメディアはやっぱきわどくなかったってことでええんか？",
		"noName": "名前はあらへんで",
		"preferenceSyncConflictTitle": "サーバーに設定値があるみたいやわ",
		"preferenceSyncConflictText": "同期が有効にされた設定項目は設定値をサーバーに保存するねんけど、この設定項目はサーバーに保存されたやつがあるみたいやわ。どないするん？",
		"preferenceSyncConflictChoiceMerge": "ガッチャンコしよか",
		"preferenceSyncConflictChoiceCancel": "同期の有効化はやめとくわ",
		"directMessage": "チャットしよか",
		"driveAboutTip": "ドライブでは、今までアップロードしたファイルがずらーっと表示されるで。<br>\nノートにファイルをもっかいのっけたり、あとで投稿するファイルをその辺に置いとくこともできるねん。<br>\n<b>ファイルをほかすと、前にそのファイルをのっけた全部の場所(ノート、ページ、アバター、バナー等)からも見えんくなるから気いつけてな。</b><br>\nフォルダを作って整理することもできるで。",
		"turnItOn": "オンにしとこ",
		"turnItOff": "オフでええわ",
		"emojiUnmute": "絵文字ミュートやめたる",
		"unmuteX": "{x}のミュートやめたる",
		"redisplayAllTips": "全部の「ヒントとコツ」をもっかい見して",
		"hideAllTips": "「ヒントとコツ」は全部表示せんでええ",
		"defaultImageCompressionLevel_description": "低くすると画質は保てるんやけど、ファイルサイズが増えるで。<br>高くするとファイルサイズは減らせるんやけど、画質が落ちるで。",
		"defaultCompressionLevel_description": "低くすると品質は保てるんやけど、ファイルサイズが増えるで。<br>高くするとファイルサイズは減らせるんやけど、品質が落ちるで。",
		"inMinutes": "分",
		"inDays": "日",
		"safeModeEnabled": "セーフモードがオンになってるで",
		"pluginsAreDisabledBecauseSafeMode": "セーフモードがオンやから、プラグインは全部無効化されてるで。",
		"customCssIsDisabledBecauseSafeMode": "セーフモードがオンやから、カスタムCSSは適用されてへんで。",
		"themeIsDefaultBecauseSafeMode": "セーフモードがオンの間はデフォルトのテーマを使うで。セーフモードをオフにれば元に戻るで。",
		"thankYouForTestingBeta": "ベータ版使うてくれておおきに！",
		"widgets": "ウィジェット",
		"deviceInfoDescription": "なんか技術的なことで分からんこと聞くときは、下の情報も一緒に書いてもらえると、こっちも分かりやすいし、はよ直ると思います。",
		"youAreAdmin": "あんた、管理者やで",
		"presets": "プリセット",
		"previewingThemeRestore": "元に戻す",
		"_imageEditing": {
			"_vars": {
				"filename": "ファイル名"
			}
		},
		"_imageFrameEditor": {
			"tip": "画像にフレームとかメタデータを入れたラベルとかを付け足していい感じにできるで。",
			"header": "ヘッダー",
			"font": "フォント",
			"fontSerif": "セリフ",
			"fontSansSerif": "サンセリフ",
			"quitWithoutSaveConfirm": "保存せずに終わってもええんか？",
			"failedToLoadImage": "あかん、画像読み込まれへんわ"
		},
		"_chat": {
			"noMessagesYet": "まだメッセージはあらへんで",
			"individualChat_description": "特定のユーザーとサシでチャットできるで。",
			"roomChat_description": "複数人でチャットできるで。\nあと、個人チャットを許可してへんユーザーとでも、相手がええって言うならチャットできるで。",
			"inviteUserToChat": "ユーザーを招待してチャットを始めてみ",
			"noInvitations": "招待はあらへんで",
			"noRooms": "ルームはあらへんで",
			"join": "入る",
			"ignore": "ほっとく",
			"leave": "グループから抜ける",
			"deleteRoom": "ルームをほかす",
			"chatNotAvailableForThisAccountOrServer": "このサーバー、もしくはこのアカウントでチャットが有効にされてへんで。",
			"chatIsReadOnlyForThisAccountOrServer": "このサーバー、もしくはこのアカウントでチャットが読み取り専用になっとるわ。新しく書き込んだり、チャットルームを作ったり参加したりはできへんで。",
			"chatNotAvailableInOtherAccount": "相手のアカウントでチャット機能が使えんくなっとるみたいやわ。",
			"cannotChatWithTheUser": "このユーザーとのチャットを開始できへんみたいやわ",
			"cannotChatWithTheUser_description": "チャットが使えん状態になっとるか、相手がチャットを開放してへんみたいやわ。",
			"youAreNotAMemberOfThisRoomButInvited": "あんたはこのルームの参加者ちゃうけど、招待が届いとるで。参加するんやったら、招待を承認してな。",
			"doYouAcceptInvitation": "招待を承認してもええんか？",
			"chatWithThisUser": "チャットしよか",
			"thisUserAllowsChatOnlyFromFollowers": "このユーザーはフォロワーからのチャットしか受け付けとらんみたいやわ。",
			"thisUserAllowsChatOnlyFromFollowing": "このユーザーは、このユーザーがフォローしとるユーザーからのチャットしか受け付けとらんみたいやわ。",
			"thisUserAllowsChatOnlyFromMutualFollowing": "このユーザーは相互フォローのユーザーからのチャットしか受け付けとらんみたいやわ。",
			"thisUserNotAllowedChatAnyone": "このユーザーは誰からのチャットも受け付けとらんみたいやわ。",
			"chatAllowedUsers": "チャットしてもええ相手",
			"chatAllowedUsers_note": "自分からチャットメッセージを送った相手やったらこの設定に関わらずチャットできるで。",
			"_chatAllowedUsers": {
				"followers": "自分のフォロワーだけ",
				"following": "自分がフォローしとるユーザーだけ",
				"mutual": "相互フォローのユーザーだけ",
				"none": "誰もかもあかん"
			}
		},
		"_emojiPalette": {
			"enableSyncBetweenDevicesForPalettes": "パレットのデバイス間同期をつけとく",
			"paletteForMain": "メインで使うパレット",
			"paletteForReaction": "リアクションで使うパレット"
		},
		"_settings": {
			"driveBanner": "ドライブの管理と設定、使用量の確認、ファイルをアップロードするときの設定ができるで。",
			"pluginBanner": "プラグインを使うとクライアントの機能を拡張できるねん。プラグインのインストール、個別の設定と管理ができるで。",
			"notificationsBanner": "サーバーから受け取る通知の種類とか範囲、プッシュ通知の設定ができるで。",
			"serviceConnectionBanner": "外部のアプリ・サービスと連携するのに使うとるアクセストークンとかWebhookの管理と設定ができるで。",
			"accountDataBanner": "アカウントデータのアーカイブをエクスポート/インポートして管理できるで。",
			"muteAndBlockBanner": "見せんでええコンテンツの設定とか、特定のユーザーからのアクションを制限する設定と管理ができるで。",
			"accessibilityBanner": "クライアントの視覚や動作に関わるパーソナライズをして、よりええ感じに使えるように設定できるで。",
			"privacyBanner": "コンテンツの公開範囲、見つけやすさ、フォローの承認制とかアカウントのプライバシーに関わる設定ができるで。",
			"securityBanner": "パスワード、ログイン方法、認証アプリ、パスキーとかアカウントのセキュリティに関わる設定ができるで。",
			"preferencesBanner": "好みに応じた、クライアントの全体的な動作の設定ができるで。",
			"appearanceBanner": "好みに応じた、クライアントの見た目・表示方法に関わる設定ができるで。",
			"soundsBanner": "クライアントで流すサウンドの設定ができるで。",
			"makeEveryTextElementsSelectable": "全部のテキスト要素を選択できるようにする",
			"makeEveryTextElementsSelectable_description": "これをつけると、場面によったら使いにくくなるかもしれん。",
			"useStickyIcons": "アイコンがスクロールにひっつくようにする",
			"enablePullToRefresh_description": "マウスやったら、ホイールを押し込みながらドラッグしてな。",
			"realtimeMode_description": "サーバーと接続を確立して、リアルタイムでコンテンツを更新するで。通信量とバッテリーの消費が多くなるかもしれへん。",
			"contentsUpdateFrequency_description": "高いほどリアルタイムにコンテンツが更新されるんやけど、そのぶんパフォーマンスが落ちるし、通信量とバッテリーの消費も増えるねん。",
			"contentsUpdateFrequency_description2": "リアルタイムモードをつけてるんやったら、この設定がどうであれリアルタイムでコンテンツが更新されるで。",
			"emojiPaletteBanner": "絵文字ピッカーに置いとくプリセットをパレットっていうので登録したり、ピッカーの見た目を変えたりできるで。"
		},
		"_preferencesProfile": {
			"profileNameDescription": "このデバイスはなんて呼んだらええんや？"
		},
		"_preferencesBackup": {
			"noBackupsFoundTitle": "バックアップが見つからへんね",
			"noBackupsFoundDescription": "自動で作られたバックアップは見つからんかったけど、バックアップファイルを手動で保存してるんやったら、それをインポートして復元できるで。",
			"selectBackupToRestore": "復元するバックアップを選んでや",
			"youNeedToNameYourProfileToEnableAutoBackup": "自動バックアップを有効するんやったらプロファイル名の設定が必要やな。",
			"autoPreferencesBackupIsNotEnabledForThisDevice": "このデバイスで設定の自動バックアップは有効になってへんで。",
			"backupFound": "設定のバックアップがあるみたいやわ"
		},
		"_accountSettings": {
			"mayNotEffectSomeSituations": "これらの制限は簡易的なものやで。リモートサーバーでの閲覧とかモデレーション時とか、一部のシチュエーションでは適用されへんかもしれん。"
		},
		"_delivery": {
			"_type": {
				"softwareSuspended": "配信停止中のソフトウェアやから停止中"
			}
		},
		"_serverSettings": {
			"remoteNotesCleaning_description": "つけると、参照されてへん古いリモートの投稿を定期的にクリーンアップしてデータベースの肥大化を抑えてくれるで。",
			"deliverSuspendedSoftwareDescription": "脆弱性とかの理由で、サーバーのソフトウェアの名前とバージョンの範囲を決めて配信を止められるで。このバージョン情報はサーバーが提供したものやから、信頼性は保証されへん。バージョン指定には semver の範囲指定が使えるねんけど、>= 2024.3.1と指定すると 2024.3.1-custom.0 みたいなカスタムバージョンが含まれへんから、>= 2024.3.1-0 みたいに prerelease を指定するとええかもしれへんな。",
			"singleUserMode_description": "このサーバーを使うとるんが自分だけなんやったら、このモードを有効にすると動作がええ感じになるで。",
			"signToActivityPubGet_description": "通常はつけといてな。連合の通信に関わる問題があるんやったら、無効にすると改善するかもしれへんけど、逆にサーバーによっては通信ができんくなることがあるで。",
			"proxyRemoteFiles_description": "つけると、リモートのファイルをプロキシして提供するで。画像のサムネイル生成とかユーザーのプライバシー保護にええな。",
			"allowExternalApRedirect_description": "つけると、他のサーバーがうちのサーバーを通して第三者のコンテンツを照会できるようになるんやけど、コンテンツのなりすましが発生するかもしれへん。",
			"userGeneratedContentsVisibilityForVisitor_description": "モデレーションが行き届きにくい不適切なリモートコンテンツとかが、うちのサーバー経由で図らずもインターネットに公開されてまうことによるトラブルを防止できたりするで。",
			"userGeneratedContentsVisibilityForVisitor_description2": "サーバーで受け取ったリモートのコンテンツを含め、サーバー内の全部のコンテンツを何でもかんでもインターネットに公開するのはリスクを伴うねん。特に、分散型の特性を知らん閲覧者にとっては、リモートのコンテンツやったとしてもサーバー内で作られたコンテンツやと誤認してまうかもしれへんから、注意が必要やな。",
			"restartServerSetupWizardConfirm_title": "サーバーの初期設定ウィザードをやり直すん？",
			"restartServerSetupWizardConfirm_text": "現在の一部の設定はリセットされるで。"
		},
		"_role": {
			"preserveAssignmentOnMoveAccount_description": "つけると、このロールがのっかったアカウントが引っ越したときに、引っ越し先アカウントにもこのロールがのっかるようになるで。",
			"_options": {
				"uploadableFileTypes_caption": "MIMEタイプを指定してや。改行で区切って複数指定もできるし、アスタリスク(*)でワイルドカード指定もできるで。(例: image/*)",
				"uploadableFileTypes_caption2": "ファイルによっては種別がわからんこともあるで。そないなファイルを許可するんやったら {x} を指定に追加してな。"
			}
		},
		"_aboutMisskey": {
			"projectMembers": ""
		},
		"_sfx": {
			"chatMessage": "チャットしよか"
		},
		"_auth": {
			"alreadyAuthorized": "このアプリはもうアクセスを許可してるみたいやで。"
		},
		"_widgets": {
			"chat": "チャットしよか"
		},
		"_widgetOptions": {
			"showHeader": "ヘッダー出す",
			"height": "高さ",
			"_button": {
				"colored": "色付き"
			},
			"_clock": {
				"size": "大きさ"
			},
			"_birthdayFollowings": {
				"period": "期間"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "アップロードされてへんファイルがあるんやけど、ほかしてフォームを閉じてもええんか？",
			"uploaderTip": "ファイルはまだアップロードされてへんで。ファイルのメニューから、リネームとか画像のクロップ、ウォーターマークをのっける、圧縮するかどうかなんかを設定できるで。ファイルはノートを投稿するときに自動でアップロードされるで。",
			"_howToUse": {
				"toolbar_description": "ファイルとかアンケートを付けたり、注釈とかハッシュタグを書いたり、絵文字とかメンションとかを付け足したりできるで。",
				"account_description": "投稿するアカウントを変えたり、アカウントに保存した下書きとか予約投稿とかを見れるで。",
				"visibility_title": "公開範囲",
				"visibility_description": "ノートを誰に見せたいかはここで切り替えてな。",
				"menu_title": "メニュー",
				"menu_description": "下書きに保存したり、投稿の予約したり、リアクションの受け入れ設定とか…なんか色々できるで。",
				"submit_description": "ノートを投稿するときはここ押してな。Ctrl + Enter / Cmd + Enter でも投稿できるで。"
			}
		},
		"_notification": {
			"scheduledNotePosted": "予約ノートが投稿されたで",
			"scheduledNotePostFailed": "予約ノート投稿できんかったで",
			"chatRoomInvitationReceived": "チャットルームへ招待されたで"
		},
		"_deck": {
			"_columns": {
				"clip": "クリップ",
				"chat": "チャットしよか"
			}
		},
		"_externalResourceInstaller": {
			"_meta": {
				"base": ""
			},
			"_vendorInfo": {
				"title": "",
				"endpoint": "",
				"hashVerify": ""
			},
			"_errors": {
				"_invalidParams": {
					"title": "",
					"description": "外部サイトからデータを持ってくるのに欲しい情報が足らへんみたいやわ。URLは合っとる？"
				},
				"_resourceTypeNotSupported": {
					"title": "",
					"description": ""
				},
				"_failedToFetch": {
					"title": ""
				}
			}
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"description": "URLプレビューのサムネイル画像が読み込まれへんくなるで。"
			},
			"_disableUrlPreview": {
				"description": "URLプレビュー機能を切るで。サムネイル画像だけと違って、リンク先の情報の読み込み自体を削減できるで。"
			}
		},
		"_urlPreviewSetting": {
			"allowRedirectDescription": "入力されたURLがリダイレクトされるとき、そのリダイレクト先をたどってプレビューを表示するかどうかを設定できるで。無効にするとサーバーリソースを節約できるんやけど、リダイレクト先の内容は表示されへんくなるで。"
		},
		"_search": {
			"pleaseEnterServerHost": "サーバーのホストはどないするん？",
			"pleaseSelectUser": "ユーザーを選んでや"
		},
		"_serverSetupWizard": {
			"installCompleted": "Misskeyのインストールが終わったで！",
			"firstCreateAccount": "最初は、管理者アカウントを作成しよか。",
			"accountCreated": "管理者アカウントができたで！",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "このウィザードで簡単にええ感じのサーバーの設定ができるで。",
			"settingsYouMakeHereCanBeChangedLater": "ここでの設定は、あとからでも変えられるで。",
			"howWillYouUseMisskey": "Misskeyをどんな感じに使うん？",
			"_use": {
				"single_youCanCreateMultipleAccounts": "お一人様サーバーとして運用するとしても、アカウントは必要に応じて複数作れるで。"
			},
			"openServerAdvice": "不特定多数の利用者を受け入れるには相応のリスクがあるで。トラブルに対処できるよう、ちゃんとしたモデレーション体制で運営しいや。",
			"openServerAntiSpamAdvice": "うちのサーバーがスパムの踏み台にならへんように、reCAPTCHAとかのアンチボット機能を使う、みたいなセキュリティ対策もしっかり考えてな。",
			"howManyUsersDoYouExpect": "どれくらいの人数を考えとるん？",
			"largeScaleServerAdvice": "大規模なサーバーやったら、ロードバランシングとかデータベースのレプリケーションみたいな、高度なインフラストラクチャーの知識が必要になるかもしれへんわ。",
			"doYouConnectToFediverse": "Fediverseと接続するんやっけ？",
			"doYouConnectToFediverse_description1": "分散型サーバーでできたネットワーク(Fediverse)に繋げると、他のサーバーと相互にコンテンツのやり取りができるようになるで。",
			"doYouConnectToFediverse_description2": "Fediverseと接続することは「連合」とも呼ばれるな。",
			"youCanConfigureMoreFederationSettingsLater": "連合してもええサーバーの指定とか、高度な設定も後でできるで。",
			"remoteContentsCleaning_description": "連合すると、ぎょうさんコンテンツを受け取り続けることになるねん。自動クリーニングをつけると、参照されてない古いコンテンツを自動でサーバーからほかして、ストレージを節約できるで。",
			"adminInfo_description": "問い合わせを受け付けるのに使う管理者情報を設定しよか。",
			"adminInfo_mustBeFilled": "オープンサーバー、もしくは連合を入れとるんやったら必ず入力せなあかんで。",
			"followingSettingsAreRecommended": "こういう設定がええかもな",
			"settingsCompleted": "設定が終わったで！",
			"settingsCompleted_description": "お疲れさん。準備ができたから、さっそくサーバーを使い始められるで。",
			"settingsCompleted_description2": "細かいサーバー設定は、「コントロールパネル」を見てみてな。",
			"_donationRequest": {
				"text1": "Misskeyは有志で開発されとる無料のソフトウェアやで。",
				"text2": "今後も開発を続けられるように、よかったらぜひカンパをお願いするわ。",
				"text3": "支援者向け特典もあるで！"
			}
		},
		"_uploader": {
			"abortConfirm": "アップロードされてへんファイルがあるんやけど、やめてもええんか？",
			"doneConfirm": "アップロードされてへんファイルがあるんやけど、完了してもええんか？",
			"maxFileSizeIsX": "アップロードできるファイルサイズは{x}までやで。",
			"tip": "ファイルはまだアップロードされてへんで。このダイアログで、アップロードする前に確認・リネーム・圧縮・クロッピングとかをできるで。準備が出来たら、「アップロード」ボタンを押してアップロードしてな。"
		},
		"_clientPerformanceIssueTip": {
			"title": "バッテリーようさん食うなぁと思ったら",
			"makeSureDisabledAdBlocker": "アドブロッカーを切ってみてや",
			"makeSureDisabledAdBlocker_description": "アドブロッカーはパフォーマンスに影響があるかもしれへん。OSの機能とかブラウザの機能・アドオンとかでアドブロッカーが有効になってないか確認してや。",
			"makeSureDisabledCustomCss": "カスタムCSSを無効にしてみてや",
			"makeSureDisabledCustomCss_description": "スタイルを上書きするとパフォーマンスに影響があるかもしれへん。カスタムCSSとか、スタイルを上書きする拡張機能が有効になってないか確認してや。",
			"makeSureDisabledAddons": "拡張機能を無効にしてみてや",
			"makeSureDisabledAddons_description": "なんかの拡張機能がクライアントの動作にちょっかいをかけてパフォーマンスに影響を与えてるかもしれへん。ブラウザの拡張機能を無効にして良くなるか確認してや。"
		},
		"_clip": {
			"tip": "クリップは、ノートをまとめられる機能やで。"
		},
		"_userLists": {
			"tip": "好きなユーザーを含むリストを作れるねん。作ったリストはタイムラインとして表示できるで。"
		},
		"_watermarkEditor": {
			"tip": "画像にクレジット情報とかのウォーターマークをのっけられるで。",
			"quitWithoutSaveConfirm": "保存せずに終わってもええんか？",
			"driveFileTypeWarn": "このファイルは対応しとらへん",
			"driveFileTypeWarnDescription": "画像ファイルを選んでや",
			"opacity": "不透明度",
			"scale": "大きさ",
			"text": "テキスト",
			"position": "位置",
			"type": "タイプ",
			"image": "画像",
			"advanced": "高度",
			"angle": "角度",
			"failedToLoadImage": "あかん、画像読み込まれへんわ"
		},
		"_imageEffector": {
			"discardChangesConfirm": "変更をせんで終わるか？",
			"failedToLoadImage": "あかん、画像読み込まれへんわ",
			"_fxProps": {
				"angle": "角度",
				"scale": "大きさ",
				"size": "大きさ",
				"offset": "位置",
				"color": "色",
				"opacity": "不透明度",
				"lightness": "明るさ"
			}
		},
		"_drafts": {
			"cannotCreateDraftAnymore": "下書きはこれ以上は作れへんな。",
			"cannotCreateDraft": "この内容で下書きは作れへんな。",
			"delete": "下書きをほかす",
			"deleteAreYouSure": "下書きをほかしてもええか？",
			"noDrafts": "下書きはあらへん"
		},
		"_qr": {
			"showTabTitle": "表示",
			"shareText": "Fediverseでフォローしてな！",
			"raw": "テキスト"
		}
	},
	"kab-KAB": {
		"_imageFrameEditor": {
			"font": "Tasefsit",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		}
	},
	"kn-IN": {
		"mention": "ಹೆಸರಿಸಿದ",
		"_theme": {
			"keys": {
				"mention": "ಹೆಸರಿಸಿದ"
			}
		},
		"_visibility": {
			"specified": "ನೇರ ಟಿಪ್ಪಣಿಗಳು"
		},
		"_notification": {
			"_types": {
				"mention": "ಹೆಸರಿಸಿದ"
			}
		},
		"_deck": {
			"_columns": {
				"direct": "ನೇರ ಟಿಪ್ಪಣಿಗಳು"
			}
		}
	},
	"ko-GS": {
		"usernameInvalidFormat": "a~z, A~Z, 0-9, _를 쓸 수 있다",
		"popup": "팝업",
		"_imageEditing": {
			"_vars": {
				"filename": "파일 이럼"
			}
		},
		"_visibility": {
			"specified": "쪽지 서기"
		},
		"_deck": {
			"_columns": {
				"clip": "클립 맨걸기",
				"direct": "쪽지 서기"
			}
		},
		"_watermarkEditor": {
			"image": "이미지"
		},
		"_qr": {
			"showTabTitle": "보기"
		}
	},
	"lo-LA": {
		"reset": "ຣີເຊັດ",
		"_imageEditing": {
			"_vars": {
				"filename": "ຊື່ໄຟລ໌"
			}
		},
		"_widgetOptions": {
			"height": "ຄວາມສູງ"
		},
		"_visibility": {
			"specified": "ໂພສ Direct note"
		},
		"_postForm": {
			"_howToUse": {
				"menu_title": "ເມນູ"
			}
		},
		"_deck": {
			"_columns": {
				"direct": "ໂພສ Direct note"
			}
		},
		"_watermarkEditor": {
			"image": "ຮູບພາບ"
		}
	},
	"nl-NL": {
		"copyLinkRenote": "",
		"previewingThemeRestore": "Herstellen",
		"_imageEditing": {
			"_vars": {
				"filename": "Bestandsnaam"
			}
		},
		"_widgetOptions": {
			"height": "Hoogte"
		},
		"_visibility": {
			"specified": "Directe notities"
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Zichtbaarheid",
				"menu_title": "Menu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Clip aanmaken",
				"direct": "Directe notities"
			}
		},
		"_watermarkEditor": {
			"image": "Afbeeldingen",
			"advanced": "Geavanceerd"
		},
		"_qr": {
			"showTabTitle": "Weergave"
		}
	},
	"no-NO": {
		"inMinutes": "Minutter",
		"inDays": "Dager",
		"_imageEditing": {
			"_vars": {
				"filename": "Filnavn"
			}
		},
		"_imageFrameEditor": {
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		},
		"_widgetOptions": {
			"height": "Høyde",
			"_clock": {
				"size": "Størrelse"
			}
		},
		"_postForm": {
			"_howToUse": {
				"menu_title": "Meny"
			}
		},
		"_watermarkEditor": {
			"scale": "Størrelse",
			"text": "Tekst",
			"type": "Type",
			"image": "Bilder"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "Størrelse",
				"size": "Størrelse",
				"color": "Farge"
			}
		},
		"_qr": {
			"raw": "Tekst"
		}
	},
	"pt-PT": {
		"continueOnRemote": "",
		"softwareName": "Software",
		"preprocessing": "Preparando...",
		"uploadNFiles": "Enviar {n} arquivos",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "\"{x}\" está ativado. Você gostaria de desligar a sincronização e alterar manualmente?",
		"newNote": "Nova Nota",
		"notificationSoundSettings": "Configurações de som de notificações",
		"needToRestartServerToApply": "É necessário reiniciar o servidor para aplicar as mudanças.",
		"cannotUploadBecauseUnallowedFileType": "Não foi possível fazer o envio, pois o formato do arquivo não foi autorizado.",
		"cannotPreview": "Não foi possível carregar prévia",
		"custom": "Personalizado",
		"usersSearchNotAvailable": "Pesquisa de usuário está indisponível.",
		"emailVerificationFailedError": "Houve um problema ao verificar seu endereço de email. O link pode ter expirado.",
		"draft": "Rascunhos",
		"draftsAndScheduledNotes": "Rascunhos e notas agendadas.",
		"preferenceSyncConflictChoiceMerge": "Combinar",
		"directMessage": "Conversar com usuário",
		"directMessage_short": "Mensagem",
		"driveAboutTip": "No Drive, uma lista de arquivos enviados no passado será exibida. <br>\nVocê pode reutilizar esses arquivos anexando-os às notas, ou você pode enviar arquivos para publicar posteriormente. <br>\n<b>Cuidado ao excluir um arquivo, pois ele será removido de quaisquer outros lugares onde está sendo utilizado (notas, páginas, avatares, banners, etc.)</b><br>\nVocê também pode criar pastas para organizar seus arquivos.",
		"scrollToClose": "Role a página para fechar",
		"advice": "Dica",
		"realtimeMode": "Modo tempo-real",
		"turnItOn": "Ativar",
		"turnItOff": "Desativar",
		"emojiMute": "Silenciar emoji",
		"emojiUnmute": "Reativar emoji",
		"muteX": "Silenciar {x}",
		"unmuteX": "Reativar {x}",
		"abort": "Abortar",
		"tip": "Dicas e Truques",
		"redisplayAllTips": "Mostrar todas as \"Dicas e Truques\" novamente",
		"hideAllTips": "Ocultas todas as \"Dicas e Truques\"",
		"defaultImageCompressionLevel": "Nível de compressão de imagem padrão",
		"defaultImageCompressionLevel_description": "Alto, reduz o tamanho do arquivo mas, também, a qualidade da imagem.<br>Alto, reduz o tamanho do arquivo mas, também, a qualidade da imagem.",
		"defaultCompressionLevel": "Nível padrão de compressão",
		"defaultCompressionLevel_description": "Menor compressão preserva a qualidade mas aumenta o tamanho do arquivo.<br>Maior compressão reduz o tamanho do arquivo mas diminui a qualidade.",
		"inMinutes": "Minuto(s)",
		"inDays": "Dia(s)",
		"safeModeEnabled": "Modo seguro está habilitado",
		"pluginsAreDisabledBecauseSafeMode": "Todos os plugins estão desabilitados porque o modo seguro está habilitado.",
		"customCssIsDisabledBecauseSafeMode": "CSS personalizado não está aplicado porque o modo seguro está habilitado.",
		"themeIsDefaultBecauseSafeMode": "Enquanto o modo seguro estiver ativo, o tema padrão é utilizado. Desabilitar o modo seguro reverterá essas mudanças.",
		"thankYouForTestingBeta": "Obrigado por nos ajudar a testar a versão beta!",
		"createUserSpecifiedNote": "Criar uma nota direta",
		"schedulePost": "Agendar publicação",
		"scheduleToPostOnX": "Agendar nota para {x}",
		"scheduledToPostOnX": "A nota está agendada para {x}",
		"schedule": "Agendar",
		"scheduled": "Agendado",
		"widgets": "Widgets",
		"presets": "Predefinições",
		"previewingThemeRestore": "Restaurar",
		"_imageEditing": {
			"_vars": {
				"filename": "Nome do Ficheiro"
			}
		},
		"_imageFrameEditor": {
			"header": "Cabeçalho",
			"withQrCode": "Código QR",
			"font": "Fonte",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "Descartar mudanças?"
		},
		"_compression": {
			"_quality": {
				"high": "Qualidade alta",
				"medium": "Qualidade média",
				"low": "Qualidade baixa"
			},
			"_size": {
				"large": "Tamanho grande",
				"medium": "Tamanho médio",
				"small": "Tamanho pequeno"
			}
		},
		"_order": {
			"newest": "Priorizar Mais Novos",
			"oldest": "Priorizar Mais Antigos"
		},
		"_chat": {
			"messages": "Mensagem",
			"youAreNotAMemberOfThisRoomButInvited": "Você não é um participante da sala, mas recebeu um convite. Por favor, aceite o convite para entrar.",
			"doYouAcceptInvitation": "Aceita o convite?"
		},
		"_settings": {
			"enableHighQualityImagePlaceholders": "Exibir prévias para imagens de alta qualidade",
			"uiAnimations": "Animações de UI",
			"enablePullToRefresh": "Puxe para atualizar",
			"enablePullToRefresh_description": "Quando estiver utilizando um mouse, arraste enquanto aperta a roda de rolagem.",
			"realtimeMode_description": "Estabelece uma conexão com o servidor e atualiza o conteúdo em tempo real. Isso pode aumentar o tráfego e uso de memória.",
			"contentsUpdateFrequency": "Frequência da obtenção de conteúdo",
			"contentsUpdateFrequency_description": "Quanto maior o valor, mais o conteúdo atualiza. Porém, há uma diminuição do desempenho e aumento do tráfego e consumo de memória.",
			"contentsUpdateFrequency_description2": "Quando o modo tempo-real está ativado, o conteúdo é atualizado em tempo real, ignorando essa opção.",
			"showUrlPreview": "Exibir prévia de URL",
			"showAvailableReactionsFirstInNote": "Exibir reações disponíveis no topo.",
			"showPageTabBarBottom": "Mostrar barra de aba da página inferiormente"
		},
		"_preferencesProfile": {
			"manageProfiles": "Gerenciar Perfis"
		},
		"_delivery": {
			"_type": {
				"softwareSuspended": "Suspenso, pois esse software não está recebendo conteúdo"
			}
		},
		"_serverSettings": {
			"remoteNotesCleaning": "Limpeza automática de notas remotas",
			"remoteNotesCleaning_description": "Quando habilitado, notas remotas obsoletas e não utilizadas serão periodicamente limpadas para previnir sobrecarga no banco de dados.",
			"remoteNotesCleaningMaxProcessingDuration": "Maximizar tempo de processamento da limpeza",
			"remoteNotesCleaningExpiryDaysForEachNotes": "Mínimo de dias para retenção de notas",
			"deliverSuspendedSoftware": "Software Suspenso",
			"deliverSuspendedSoftwareDescription": "Você pode especificar uma faixa de nomes e versões do software de servidores para cancelar o envio de conteúdo por motivos como vulnerabilidades. Essa informação da versão é providenciada pelo servidor e pode não ser confiável. Uma faixa semver pode ser utilizada para especificar a versão, mas colocar '>= 2024.3.1' não incluirá versões personalizadas como '2024.3.1-custom.0'. Logo, é recomendado inserir uma especificação como '>= 2024.3.1-0'",
			"singleUserMode": "Modo de usuário único",
			"singleUserMode_description": "Se você é o único usuário desse servidor, habilitar esse modo irá otimizar a performance.",
			"signToActivityPubGet": "Assinar solicitações GET do ActivityPub",
			"signToActivityPubGet_description": "Normalmente, isso deve ser habilitado. Desabilitar pode melhorar o desempenho na federação, mas também pode cortar a federação com alguns servidores.",
			"proxyRemoteFiles": "Passar arquivos remotos por proxy",
			"proxyRemoteFiles_description": "Se habilitado, o servidor irá servir arquivos remotos através de um proxy. Isso é útil para gerar prévias de imagens e proteger a privacidade do usuário.",
			"allowExternalApRedirect": "Permitir redirecionamento de conteúdo pelo ActivityPub",
			"allowExternalApRedirect_description": "Se habilitado, outros servidores podem solicitar conteúdo de terceiros através desse servidor, o que pode resultar em falsificação de conteúdo (spoofing).",
			"userGeneratedContentsVisibilityForVisitor": "Visibilidade de conteúdo dos usuários para visitantes",
			"userGeneratedContentsVisibilityForVisitor_description": "Isso é útil para prevenir problemas causados por conteúdo inapropriado de usuários remotos de servidores com pouca ou nenhuma moderação, que pode ser hospedado na internet a partir desse servidor.",
			"userGeneratedContentsVisibilityForVisitor_description2": "Publicar todo o conteúdo do servidor para a internet pode ser arriscado. Isso é especialmente importante para visitantes que desconhecem a natureza distribuída do conteúdo na internet, pois eles podem acreditar que o conteúdo remoto é criado por usuários desse servidor.",
			"restartServerSetupWizardConfirm_title": "Reiniciar o assistente de configuração?",
			"restartServerSetupWizardConfirm_text": "Algumas configurações atuais serão reiniciadas.",
			"entrancePageStyle": "Estilo da página de entrada",
			"showTimelineForVisitor": "Mostrar linha do tempo",
			"showActivitiesForVisitor": "Mostrar atividades",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "Tudo é público",
				"localOnly": "Conteúdo local é publicado, conteúdo remoto é privado",
				"none": "Tudo é privado"
			}
		},
		"_role": {
			"_options": {
				"maxFileSize": "Tamanho máximo de envio de arquivos",
				"canSearchUsers": "Busca de usuário",
				"uploadableFileTypes": "Tipos de arquivo enviáveis",
				"uploadableFileTypes_caption": "Especifica tipos MIME permitidos. Múltiplos tipos MIME podem ser especificados separando-os por linha. Curingas podem ser especificados com um asterisco (*). (exemplo, image/*)",
				"uploadableFileTypes_caption2": "Alguns tipos de arquivos podem não ser detectados. Para permiti-los, adicione {x} à especificação.",
				"noteDraftLimit": "Limite de rascunhos possíveis",
				"scheduledNoteLimit": "Número máximo de notas agendadas simultâneas",
				"watermarkAvailable": "Disponibilidade da função de marca d'água"
			}
		},
		"_theme": {
			"copyThemeCode": "Copiar código do tema"
		},
		"_time": {
			"month": "Mês(es)"
		},
		"_widgetOptions": {
			"showHeader": "Exibir cabeçalho",
			"height": "Altura",
			"_button": {
				"colored": "Colorido"
			},
			"_clock": {
				"size": "Tamanho"
			},
			"_birthdayFollowings": {
				"period": "Duração"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "Há arquivos que não foram enviados, gostaria de descartá-los e fechar o editor?",
			"uploaderTip": "O arquivo ainda não foi enviado. No menu do arquivo, você pode renomear, cortar, adicionar uma marca d'água, comprimir ou descomprimir um arquivo. Arquivos serão enviados automaticamente ao publicar a nota.",
			"_howToUse": {
				"visibility_title": "Visibilidade",
				"menu_title": "Menu\n"
			}
		},
		"_notification": {
			"scheduledNotePosted": "Nota agendada foi publicada",
			"scheduledNotePostFailed": "Não foi possível publicar nota agendada"
		},
		"_deck": {
			"_columns": {
				"clip": "Clipe"
			}
		},
		"_fileViewer": {
			"usage": "Usado"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "Esconder miniaturas em prévias de URL",
				"description": "Miniaturas em prévias de URL não serão carregadas."
			},
			"_disableUrlPreview": {
				"title": "Desabilitar prévias de URL",
				"description": "Desabilita a função de prévias de URL. Diferente das miniaturas, essa função impede o carregamento de toda informação do link."
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "Permitir redirecionamentos de URL em prévias.",
			"allowRedirectDescription": "Se um URL tem um redirecionamento, você pode habilitar essa função para segui-lo e exibir a prévia do conteúdo redirecionado. Desabilitar isso irá economizar recursos, mas o conteúdo não será exibido."
		},
		"_bootErrors": {
			"otherOption4": "Abrir Misskey no modo seguro"
		},
		"_serverSetupWizard": {
			"installCompleted": "Instalação do Misskey concluída!",
			"firstCreateAccount": "Para iniciar, crie uma conta de administrador.",
			"accountCreated": "Conta de administrador foi criada!",
			"serverSetting": "Configurações de Servidor",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "O assistente facilita a configuração do servidor.",
			"settingsYouMakeHereCanBeChangedLater": "Configurações alteradas pelo assistente podem ser ajustadas posteriormente.",
			"howWillYouUseMisskey": "Como você usará o Misskey?",
			"_use": {
				"single": "Servidor de Usuário Único",
				"single_description": "Utilizar servidor sozinho.",
				"single_youCanCreateMultipleAccounts": "Múltiplas contas podem ser criadas se necessário, mesmo operando como servidor de usuário único.",
				"group": "Servidor de Grupo",
				"group_description": "Convide outros usuários confiáveis para utilizar com mais de um usuário",
				"open": "Servidor Público",
				"open_description": "Permitir registro de todos."
			},
			"openServerAdvice": "Aceitar um número alto de pessoas desconhecidas pode envolve um risco. Recomendamos que você opere com um sistema de moderação confiável para resolver quaisquer problemas.",
			"openServerAntiSpamAdvice": "Para prevenir que o seu servidor se torne alvo de spam, é essencial cuidar da segurança habilitando recursos antibot como o reCAPTCHA.",
			"howManyUsersDoYouExpect": "Quantos usuários você espera?",
			"_scale": {
				"small": "Menos que 100 (pequeno porte)",
				"medium": "Entre 100 e 1000 usuários (médio porte)",
				"large": "Mais que 1000 usuários (larga escala)"
			},
			"largeScaleServerAdvice": "Servidores de larga escala podem precisar de conhecimento avançado de infraestrutura, como balanceamento de carga e replicação de banco de dados.",
			"doYouConnectToFediverse": "Você deseja conectar-se com o Fediverso?",
			"doYouConnectToFediverse_description1": "Quando conectado com uma rede distribuída de servidores (Fediverso), o conteúdo pode ser trocado com outros servidores.",
			"doYouConnectToFediverse_description2": "Conectar com o Fediverso também é chamado de \"federação\"",
			"youCanConfigureMoreFederationSettingsLater": "Configurações adicionais como especificar servidores para conectar-se com podem ser feitas posteriormente",
			"remoteContentsCleaning": "Limpeza automática de conteúdos recebidos",
			"remoteContentsCleaning_description": "A federação pode resultar em uma entrada contínua de conteúdo. Habilitar a limpeza automática removerá conteúdo obsoleto e não referenciado do servidor para economizar armazenamento.",
			"adminInfo": "Informações da administração",
			"adminInfo_description": "Define as informações do administrador usadas para receber consultas.",
			"adminInfo_mustBeFilled": "Deve ser preenchido se o servidor é público ou se a federação está ativa.",
			"followingSettingsAreRecommended": "As configurações a seguir são recomendadas",
			"applyTheseSettings": "Aplicar essas configurações",
			"skipSettings": "Pular configuração",
			"settingsCompleted": "Instalação concluída!",
			"settingsCompleted_description": "Obrigado pelo seu tempo. Agora que tudo está pronto, você pode começar a utilizar o servidor.",
			"settingsCompleted_description2": "As configurações do servidor podem ser alteradas no \"Painel de Controle\"",
			"donationRequest": "Solicitação de Doação",
			"_donationRequest": {
				"text1": "Misskey é software aberto desenvolvido por voluntários.",
				"text2": "Nós apreciaríamos o seu apoio para podermos continuar o desenvolvimento desse software no futuro.",
				"text3": "Também há benefícios especiais para apoiadores!"
			}
		},
		"_uploader": {
			"editImage": "Editar Imagem",
			"compressedToX": "Comprimido para {x}",
			"savedXPercent": "Salvando {x}%",
			"abortConfirm": "Alguns arquivos não foram enviados, deseja abortar?",
			"doneConfirm": "Alguns arquivos não foram enviados, deseja continuar mesmo assim?",
			"maxFileSizeIsX": "O tamanho máximo de arquivos enviados é {x}",
			"allowedTypes": "Tipos de arquivo enviáveis",
			"tip": "O arquivo não foi enviado. Então, esse diálogo permite que você confirme, renomeie, comprima e recorte o arquivo antes de enviar. Quando estiver pronto, você pode enviar apertando  o botão \"Enviar\"."
		},
		"_clientPerformanceIssueTip": {
			"title": "Dicas de desempenho",
			"makeSureDisabledAdBlocker": "Desative o seu bloqueador de anúncios",
			"makeSureDisabledAdBlocker_description": "Bloqueadores de anúncios podem afetar o desempenho. Certifique-se que eles não estão habilitados no seu sistema ou nos recursos/extensões do navegador. ",
			"makeSureDisabledCustomCss": "Desabilite CSS personalizado",
			"makeSureDisabledCustomCss_description": "Substituir o estilo da página pode afetar o desempenho. Certifique-se que o CSS personalizado ou extensões que modifiquem o estilo da página estejam desabilitados.",
			"makeSureDisabledAddons": "Desabilite extensões",
			"makeSureDisabledAddons_description": "Algumas extensões podem afetar comportamentos do cliente e afetar o desempenho. Por favor, desative as extensões do seu navegador e veja se isso melhora a situação."
		},
		"_clip": {
			"tip": "Clip é uma função que permite organização das suas notas."
		},
		"_userLists": {
			"tip": "Listas podem conter qualquer usuário que você especificar em sua criação. A lista criada aparece como uma linha do tempo exibindo usuários selecionados."
		},
		"watermark": "Marca d'água",
		"defaultPreset": "Predefinição Padrão",
		"_watermarkEditor": {
			"tip": "Uma marca d'água, como informação de autoria, pode ser adicionada à imagem.",
			"quitWithoutSaveConfirm": "Descartar mudanças?",
			"driveFileTypeWarn": "Esse arquivo não é compatível",
			"driveFileTypeWarnDescription": "Escolha um arquivo de imagem",
			"title": "Editar marca d'água",
			"cover": "Cobrir tudo",
			"repeat": "Espalhar pelo conteúdo",
			"opacity": "Opacidade",
			"scale": "Tamanho",
			"text": "Texto",
			"qr": "Código QR",
			"position": "Posição",
			"margin": "Margem",
			"type": "Tipo",
			"image": "imagem",
			"advanced": "Avançado",
			"angle": "Ângulo",
			"stripe": "Listras",
			"stripeWidth": "Largura da linha",
			"stripeFrequency": "Número de linhas",
			"polkadot": "Bolinhas",
			"checker": "Xadrez",
			"polkadotMainDotOpacity": "Opacidade da bolinha principal",
			"polkadotMainDotRadius": "Raio da bolinha principal",
			"polkadotSubDotOpacity": "Opacidade da bolinha secundária",
			"polkadotSubDotRadius": "Raio das bolinhas adicionais",
			"polkadotSubDotDivisions": "Número de bolinhas adicionais",
			"leaveBlankToAccountUrl": "Deixe em branco para utilizar URL da conta"
		},
		"_imageEffector": {
			"title": "Efeitos",
			"addEffect": "Adicionar efeitos",
			"discardChangesConfirm": "Tem certeza que deseja sair? Há mudanças não salvas.",
			"_fxs": {
				"chromaticAberration": "Aberração cromática",
				"glitch": "Glitch",
				"mirror": "Espelho",
				"invert": "Inverter Cores",
				"grayscale": "Tons de Cinza",
				"blur": "Desfoque",
				"pixelate": "Pixelizar",
				"colorAdjust": "Correção de Cores",
				"colorClamp": "Compressão de Cores",
				"colorClampAdvanced": "Compressão Avançada de Cores",
				"distort": "Distorção",
				"threshold": "Limiarização Binária",
				"zoomLines": "Linhas de Ação",
				"stripe": "Listras",
				"polkadot": "Bolinhas",
				"checker": "Xadrez",
				"blockNoise": "Bloquear Ruído",
				"tearing": "Descontinuidade",
				"fill": "Preencher"
			},
			"_fxProps": {
				"angle": "Ângulo",
				"scale": "Tamanho",
				"size": "Tamanho",
				"radius": "Raio",
				"samples": "Número de amostras",
				"offset": "Posição",
				"color": "Cor",
				"opacity": "Opacidade",
				"normalize": "Normalizar",
				"amount": "Quantidade",
				"lightness": "Esclarecer",
				"contrast": "Contraste",
				"hue": "Matiz",
				"brightness": "Brilho",
				"saturation": "Saturação",
				"max": "Máximo",
				"min": "Mínimo",
				"direction": "Direção",
				"phase": "Fase",
				"frequency": "Frequência",
				"strength": "Força",
				"glitchChannelShift": "Mudança de canal",
				"seed": "Valor da semente",
				"redComponent": "Componente vermelho",
				"greenComponent": "Componente verde",
				"blueComponent": "Componente azul",
				"threshold": "Limiar",
				"centerX": "Centralizar X",
				"centerY": "Centralizar Y",
				"zoomLinesMaskSize": "Diâmetro do centro",
				"circle": "Circular"
			}
		},
		"drafts": "Rascunhos",
		"_drafts": {
			"select": "Selecionar Rascunho",
			"cannotCreateDraftAnymore": "O número máximo de rascunhos foi excedido.",
			"cannotCreateDraft": "Você não pode criar um rascunho com esse conteúdo.",
			"delete": "Excluir Rascunho",
			"deleteAreYouSure": "Excluir rascunho?",
			"noDrafts": "Sem rascunhos",
			"replyTo": "Resposta a {user}",
			"quoteOf": "Citação à nota de {user}",
			"postTo": "Publicando em {channel}",
			"saveToDraft": "Salvar como Rascunho",
			"restoreFromDraft": "Restaurar de Rascunho",
			"restore": "Redefinir",
			"listDrafts": "Lista de Rascunhos",
			"schedule": "Agendar nota",
			"listScheduledNotes": "Lista de notas agendadas",
			"cancelSchedule": "Cancelar agendamento"
		},
		"qr": "Código QR",
		"_qr": {
			"showTabTitle": "Visualizar",
			"readTabTitle": "Escanear",
			"shareTitle": "{name} {acct}",
			"shareText": "Siga-me no Fediverso!",
			"chooseCamera": "Escolher câmera",
			"cannotToggleFlash": "Não foi possível ligar a lanterna",
			"turnOnFlash": "Ligar a lanterna",
			"turnOffFlash": "Desligar a lanterna",
			"startQr": "Retornar ao leitor de códigos QR",
			"stopQr": "Deixar o leitor de códigos QR",
			"noQrCodeFound": "Nenhum código QR encontrado",
			"scanFile": "Escanear imagem de dispositivo",
			"raw": "Texto",
			"mfm": "MFM"
		}
	},
	"ro-RO": {
		"cannotPreview": "Nu se poate previzualiza",
		"presets": "Presetate",
		"previewingThemeRestore": "Restabilește",
		"_imageEditing": {
			"_vars": {
				"filename": "Nume fișier"
			}
		},
		"_widgetOptions": {
			"height": "Înălţime",
			"_button": {
				"colored": "Colorat"
			},
			"_clock": {
				"size": "Dimensiune"
			}
		},
		"_visibility": {
			"specified": "Note directe"
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Vizibilitate",
				"menu_title": "Meniu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Clip",
				"direct": "Note directe"
			}
		},
		"_watermarkEditor": {
			"scale": "Dimensiune",
			"text": "Text",
			"position": "Poziție",
			"type": "Tip",
			"image": "Imagini",
			"advanced": "Avansat"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "Dimensiune",
				"size": "Dimensiune",
				"offset": "Poziție"
			}
		},
		"_qr": {
			"showTabTitle": "Arată",
			"raw": "Text"
		}
	},
	"si-LK": {
		"search": "සොයන්න",
		"reset": "යළි සකසන්න",
		"notifications": "දැනුම්දීම්",
		"ok": "හරි",
		"gotIt": "තේරුණා",
		"noThankYou": "එපා, ස්තුතියි",
		"noNotifications": "දැනුම්දීම් නැත",
		"settings": "සැකසුම්",
		"searchByGoogle": "සොයන්න",
		"_sfx": {
			"notification": "දැනුම්දීම්"
		},
		"_2fa": {
			"renewTOTPCancel": "එපා, ස්තුතියි"
		},
		"_widgets": {
			"notifications": "දැනුම්දීම්"
		},
		"_deck": {
			"_columns": {
				"notifications": "දැනුම්දීම්"
			}
		}
	},
	"sv-SE": {
		"previewingThemeRestore": "Återställ",
		"_imageEditing": {
			"_vars": {
				"filename": "Filnamn"
			}
		},
		"_widgetOptions": {
			"_clock": {
				"size": "Storlek"
			}
		},
		"_visibility": {
			"specified": "Direktnoter"
		},
		"_postForm": {
			"_howToUse": {
				"menu_title": "Meny"
			}
		},
		"_deck": {
			"_columns": {
				"direct": "Direktnoter"
			}
		},
		"_watermarkEditor": {
			"scale": "Storlek",
			"image": "Bilder"
		},
		"_imageEffector": {
			"_fxProps": {
				"scale": "Storlek",
				"size": "Storlek",
				"color": "Färg"
			}
		}
	},
	"th-TH": {
		"cancelFollowRequestConfirm": "ยกเลิกคำขอติดตาม {name} ใช่ไหม?",
		"rejectFollowRequestConfirm": "ปฏิเสธคำขอติดตามจาก {name} ใช่ไหม?",
		"softwareName": "ชื่อซอฟต์แวร์",
		"preprocessing": "กำลังจัดเตรียม...",
		"uploadNFiles": "อัปโหลด {n} ไฟล์",
		"readAllChatMessages": "ทำเครื่องหมายใส่ข้อความทั้งหมดว่าอ่านแล้ว",
		"startChat": "เริ่มแชต",
		"switchDarkModeManuallyWhenSyncEnabledConfirm": "“{x}” เปิดอยู่ ต้องการปิดการซิงค์และสลับโหมดด้วยตนเองหรือไม่?",
		"unselectFolder": "ยกเลิกการเลือกโฟลเดอร์",
		"dropHereToUpload": "ดรอปไฟล์ลงที่นี่เพื่ออัปโหลด",
		"excludeNotesInSensitiveChannel": "ไม่รวมโน้ตจากช่องเนื้อหาละเอียดอ่อน",
		"showMediaListByGridInWideArea": "เมื่อหน้าจอกว้างยาวขึ้น ให้เรียงรายการสื่อเป็นแนวนอน",
		"newNote": "โน้ตใหม่",
		"notificationSoundSettings": "ตั้งค่าเสียงแจ้งเตือน",
		"renoteDetails": "รายละเอียดรีโน้ต",
		"wordMuteDescription": "ย่อโน้ตที่มีวลีที่ระบุ  สามารถดูโน้ตที่ย่อแล้วได้โดยคลิกที่โน้ตเหล่านั้น",
		"showMutedWord": "แสดงคำที่ถูกปิดเสียง",
		"copiedToClipboard": "คัดลอกไปยังคลิปบอร์ดแล้ว",
		"disableShowingAnimatedImages_caption": "หากภาพเคลื่อนไหวไม่เล่นแม่จะปิดตั้งค่านี้ไปแล้ว อาจเป็นกรณีที่การตั้งค่าการช่วยการเข้าถึงหรือการประหยัดพลังงาน ของเบราว์เซอร์/OS เข้าแทรกแซง",
		"needToRestartServerToApply": "จำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์เพื่อให้การเปลี่ยนแปลงมีผล",
		"threeMonths": "3 เดือน",
		"oneYear": "1 ปี",
		"threeDays": "3 วัน",
		"logoutWillClearClientData": "เมื่อออกจากระบบ ข้อมูลการตั้งค่าของไคลเอนต์จะถูกลบออกจากเบราว์เซอร์ เพื่อให้สามารถกู้คืนข้อมูลการตั้งค่าได้เมื่อกลับมาเข้าสู่ระบบอีกครั้ง โปรดเปิดใช้งานการสำรองข้อมูลการตั้งค่าอัตโนมัติ",
		"cannotUploadBecauseUnallowedFileType": "ไม่สามารถอัปโหลดได้เนื่องจากเป็นชนิดไฟล์ที่ไม่ได้รับอนุญาต",
		"pleaseAllowPushNotification": "โปรดอนุญาตการตั้งค่าการแจ้งเตือนของเบราว์เซอร์",
		"browserPushNotificationDisabled": "ขอสิทธิ์ส่งการแจ้งเตือนล้มเหลว",
		"browserPushNotificationDisabledDescription": "ไม่มีสิทธิ์ในการส่งการแจ้งเตือนจาก {serverName} โปรดอนุญาตการแจ้งเตือนในตั้งค่าของเบราว์เซอร์ แล้วลองอีกครั้ง",
		"cannotPreview": "ไม่สามารถดูตัวอย่างได้",
		"custom": "แบบกำหนดเอง",
		"usersSearchNotAvailable": "การค้นหาผู้ใช้ไม่พร้อมใช้งาน",
		"showRoleBadgesOfRemoteUsers": "แสดงตราบทบาทที่มอบให้กับผู้ใช้ระยะไกล",
		"emailVerificationFailedError": "เกิดปัญหาในขณะตรวจสอบอีเมล อาจเป็นไปได้ว่าลิงก์หมดอายุแล้ว",
		"thisContentsAreMarkedAsSigninRequiredByAuthor": "ผู้โพสต์ได้ตั้งค่าว่าต้องเข้าสู่ระบบจึงจะสามารถดูได้",
		"lockdown": "ล็อกดาวน์",
		"pleaseSelectAccount": "โปรดเลือกบัญชี",
		"availableRoles": "บทบาทที่ใช้ได้",
		"acknowledgeNotesAndEnable": "เปิดใช้งานหลังจากที่เข้าใจข้อควรระวังแล้ว",
		"federationSpecified": "เซิร์ฟเวอร์นี้ดำเนินงานในระบบกลุ่มไวท์ลิสต์ ไม่สามารถติดต่อกับเซิร์ฟเวอร์อื่นที่ไม่ได้รับอนุญาตจากผู้ดูแลระบบได้",
		"draft": "ร่าง",
		"draftsAndScheduledNotes": "ร่างและกำหนดเวลาโพสต์",
		"confirmOnReact": "ยืนยันเมื่อทำการรีแอคชั่น",
		"preferences": "การตั้งค่าสภาพแวดล้อม",
		"accessibility": "การช่วยการเข้าถึง",
		"preferencesProfile": "โปรไฟล์ของการตั้งค่า",
		"copyPreferenceId": "คัดลือก ID การตั้งค่า",
		"resetToDefaultValue": "คืนค่าเป็นค่าเริ่มต้น",
		"overrideByAccount": "เขียนทับด้วยบัญชี",
		"untitled": "ไม่มีชื่อ",
		"noName": "ไม่มีชื่อ",
		"skip": "ข้าม",
		"restore": "กู้คืน",
		"syncBetweenDevices": "ซิงค์ระหว่างอุปกรณ์",
		"preferenceSyncConflictTitle": "การตั้งค่ามีอยู่บนเซิร์ฟเวอร์",
		"preferenceSyncConflictText": "รายการตั้งค่าที่เปิดการซิงก์จะถูกบันทึกลงเซิร์ฟเวอร์ แต่รายการตั้งค่านี้ได้ถูกบันทึกลงเซิร์ฟเวอร์ไว้อยู่แล้ว ต้องการดำเนินการอย่างไร?",
		"preferenceSyncConflictChoiceMerge": "รวมเข้าด้วยกัน",
		"preferenceSyncConflictChoiceServer": "เขียนทับด้วยค่าการตั้งค่าของเซิร์ฟเวอร์",
		"preferenceSyncConflictChoiceDevice": "เขียนทับด้วยค่าการตั้งค่าของอุปกรณ์",
		"preferenceSyncConflictChoiceCancel": "ยกเลิกการเปิดใช้งานการซิงค์",
		"paste": "วาง",
		"emojiPalette": "จานสีเอโมจิ",
		"textCount": "จำนวนอักขระ",
		"chat": "แชต",
		"directMessage": "แชตเลย",
		"directMessage_short": "ข้อความ",
		"compress": "บีบอัด",
		"top": "บน",
		"embed": "ฝัง",
		"readonly": "อ่านได้อย่างเดียว",
		"goToDeck": "กลับไปยังเด็ค",
		"federationJobs": "งานสหพันธ์",
		"driveAboutTip": "ในไดรฟ์จะแสดงรายการไฟล์ที่เคยอัปโหลดไว้ก่อนหน้า<br>\nสามารถนำมาใช้ซ้ำเมื่อแนบไฟล์ในโน้ต หรือตั้งค่าให้อัปโหลดไฟล์ล่วงหน้าเพื่อนำไปโพสต์ทีหลังได้<br>\n<b>โปรดระวัง เมื่อลบไฟล์ ไฟล์นั้นจะไม่แสดงในทุกที่ที่เคยใช้ไฟล์นี้ (โน้ต, หน้าเพจ, อวตาร, แบนเนอร์ ฯลฯ)</b><br>\nสามารถสร้างโฟลเดอร์เพื่อจัดระเบียบได้",
		"scrollToClose": "เลื่อนเพื่อปิด",
		"advice": "คำแนะนำ",
		"realtimeMode": "โหมดเรียลไทม์",
		"turnItOn": "เปิดใช้งาน",
		"turnItOff": "ปิดใช้งาน",
		"emojiMute": "ปิดเสียงเอโมจิ",
		"emojiUnmute": "เลิกปิดเสียงเอโมจิ",
		"muteX": "ปิดเสียง {x}",
		"unmuteX": "เลิกปิดเสียง {x}",
		"abort": "หยุดและยกเลิก",
		"tip": "คำแนะนำและเคล็ดลับ",
		"redisplayAllTips": "แสดงคำแนะนำและเคล็ดลับทั้งหมดอีกครั้ง",
		"hideAllTips": "ซ่อนคำแนะนำและเคล็ดลับทั้งหมด",
		"defaultImageCompressionLevel": "ค่าการบีบอัดภาพเริ่มต้น",
		"defaultImageCompressionLevel_description": "หากตั้งค่าต่ำ จะรักษาคุณภาพภาพได้ดีขึ้นแต่ขนาดไฟล์จะเพิ่มขึ้น<br>หากตั้งค่าสูง จะลดขนาดไฟล์ได้ แต่คุณภาพภาพจะลดลง",
		"defaultCompressionLevel": "ค่าการบีบอัดเริ่มต้น",
		"defaultCompressionLevel_description": "ถ้าต่ำ จะรักษาคุณภาพได้ แต่ขนาดไฟล์จะเพิ่มขึ้น<br>ถ้าสูง จะลดขนาดไฟล์ได้ แต่คุณภาพจะลดลง",
		"inMinutes": "นาที",
		"inDays": "วัน",
		"safeModeEnabled": "โหมดปลอดภัยถูกเปิดใช้งาน",
		"pluginsAreDisabledBecauseSafeMode": "เนื่องจากโหมดปลอดภัยถูกเปิดใช้งาน ปลั๊กอินทั้งหมดจึงถูกปิดใช้งาน",
		"customCssIsDisabledBecauseSafeMode": "เนื่องจากโหมดปลอดภัยถูกเปิดใช้งาน CSS แบบกำหนดเองจึงไม่ได้ถูกนำมาใช้",
		"themeIsDefaultBecauseSafeMode": "ในระหว่างที่โหมดปลอดภัยถูกเปิดใช้งาน จะใช้ธีมเริ่มต้น เมื่อปิดโหมดปลอดภัยจะกลับคืนดังเดิม",
		"thankYouForTestingBeta": "ขอบคุณที่ให้ความร่วมมือในการทดสอบเวอร์ชันเบต้า!",
		"createUserSpecifiedNote": "สร้างโน้ตแบบไดเร็กต์",
		"scheduleToPostOnX": "กำหนดเวลาให้โพสต์ไว้ที่ {x}",
		"scheduledToPostOnX": "มีการกำหนดเวลาให้โพสต์ไว้ที่ {x}",
		"schedule": "กำหนดเวลา",
		"scheduled": "กำหนดเวลา",
		"widgets": "วิดเจ็ต",
		"deviceInfo": "รายละเอียดอุปกรณ์",
		"deviceInfoDescription": "เมื่อต้องการรับความช่วยเหลือทางเทคนิค กรุณาระบุข้อมูลต่อไปนี้ซึ่งอาจช่วยแก้ไขปัญหาได้",
		"youAreAdmin": "คุณคือผู้ดูแลระบบ",
		"frame": "เฟรม",
		"presets": "พรีเซ็ต",
		"zeroPadding": "ห่างเป็น 0",
		"nothingToConfigure": "ไม่มีอะไรให้ต้ังค่า",
		"viewRenotedChannel": "แสดงช่องที่ถูกรีโน้ต",
		"previewingThemeRestore": "เลิกทำ",
		"_imageEditing": {
			"_vars": {
				"caption": "แคปชั่นของไฟล์",
				"filename": "ชื่อไฟล์",
				"filename_without_ext": "ชื่อไฟล์ที่ไม่มีนามสกุล",
				"year": "ปีที่ถ่าย",
				"month": "เดือนที่ถ่าย",
				"day": "วันที่ถ่าย",
				"hour": "เวลาที่ถ่าย (ชั่วโมง)",
				"minute": "เวลาที่ถ่าย (นาที)",
				"second": "เวลาที่ถ่าย (วินาที)",
				"camera_model": "ชื่อกล้อง",
				"camera_lens_model": "ชื่อเลนส์",
				"camera_mm": "ความยาวโฟกัส",
				"camera_mm_35": "ทางยาวโฟกัส (เทียบเท่า 35 มม.)",
				"camera_f": "รูรับแสง",
				"camera_s": "ความเร็วชัตเตอร์",
				"camera_iso": "ความไวแสง ISO",
				"gps_lat": "ละติจูด",
				"gps_long": "ลองจิจูด"
			}
		},
		"_imageFrameEditor": {
			"title": "แก้ไขเฟรม",
			"tip": "สามารถตกแต่งภาพโดยการเพิ่มป้ายที่มีเฟรมหรือเมทาเดต้าได้",
			"header": "ส่วนหัว",
			"footer": "ท้ายกระดาษ",
			"borderThickness": "ความกว้างขอบ",
			"labelThickness": "ความกว้างป้าย",
			"labelScale": "สเกลของป้าย",
			"centered": "จัดกึ่งกลาง",
			"captionMain": "แคปชั่น (ใหญ่)",
			"captionSub": "แคปชั่น (เล็ก)",
			"availableVariables": "ตัวแปรที่สามารถใช้ได้",
			"withQrCode": "QR โค้ด",
			"backgroundColor": "สีพื้นหลัง",
			"textColor": "สีตัวอักษร",
			"font": "แบบอักษร",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "ต้องการออกโดยไม่บันทึกหรือไม่?",
			"failedToLoadImage": "โหลดภาพล้มเหลว"
		},
		"_compression": {
			"_quality": {
				"high": "คุณภาพสูง",
				"medium": "คุณภาพปานกลาง",
				"low": "คุณภาพต่ำ"
			},
			"_size": {
				"large": "ขนาดใหญ่",
				"medium": "ขนาดปานกลาง",
				"small": "ขนาดเล็ก"
			}
		},
		"_order": {
			"newest": "เรียงจากใหม่ไปเก่า",
			"oldest": "เรียงจากเก่าไปใหม่"
		},
		"_chat": {
			"messages": "ข้อความ",
			"noMessagesYet": "ยังไม่มีข้อความ",
			"newMessage": "ข้อความใหม่",
			"individualChat": "แชตส่วนตัว",
			"individualChat_description": "สามารถแชตแบบตัวต่อตัวกับผู้ใช้ที่ระบุไว้ได้",
			"roomChat": "ห้องแชต",
			"roomChat_description": "สามารถแชตแบบกลุ่มหลายคนได้\nและสามารถแชตกับผู้ใช้ที่ไม่ได้อนุญาตแชตส่วนตัวได้ หากอีกฝ่ายยอมรับ",
			"createRoom": "สร้างห้อง",
			"inviteUserToChat": "เชิญผู้ใช้และเริ่มแชตได้เลย",
			"yourRooms": "ห้องที่สร้างไว้",
			"joiningRooms": "ห้องที่เข้าร่วมอยู่",
			"noInvitations": "ไม่มีคำเชิญ",
			"history": "ประวัติ",
			"noRooms": "ไม่มีห้อง",
			"inviteUser": "เชิญผู้ใช้",
			"sentInvitations": "คำเชิญที่ส่งไปแล้ว",
			"join": "เข้าร่วม",
			"ignore": "ไม่สนใจ",
			"leave": "ออกจากห้อง",
			"searchMessages": "ค้นหาข้อความ",
			"newline": "ขึ้นบรรทัดใหม่",
			"muteThisRoom": "ปิดเสียงห้องนี้",
			"deleteRoom": "ลบห้อง",
			"chatNotAvailableForThisAccountOrServer": "แชตไม่ได้เปิดใช้งานบนเซิร์ฟเวอร์นี้ หรือบัญชีนี้",
			"chatIsReadOnlyForThisAccountOrServer": "แชตบนเซิร์ฟเวอร์นี้ หรือบัญชีนี้ เป็นแบบอ่านอย่างเดียว ไม่สามารถส่งข้อความใหม่ สร้างหรือเข้าร่วมห้องแชตได้",
			"chatNotAvailableInOtherAccount": "บัญชีคู่สนทนาไม่สามารถใช้ฟังก์ชันแชตได้",
			"cannotChatWithTheUser": "ไม่สามารถเริ่มแชตกับผู้ใช้นี้ได้",
			"cannotChatWithTheUser_description": "แชตใช้งานไม่ได้ หรือคู่สนทนายังไม่ได้เปิดแชต",
			"youAreNotAMemberOfThisRoomButInvited": "คุณไม่ได้เป็นผู้เข้าร่วมห้องนี้ แต่มีคำเชิญส่งมา หากต้องการเข้าร่วม กรุณายืนยันคำเชิญ",
			"doYouAcceptInvitation": "ต้องการยอมรับคำเชิญหรือไม่?",
			"chatWithThisUser": "แชตเลย",
			"thisUserAllowsChatOnlyFromFollowers": "ผู้ใช้นี้รับแชตเฉพาะจากผู้ติดตามเท่านั้น",
			"thisUserAllowsChatOnlyFromFollowing": "ผู้ใช้นี้รับแชตเฉพาะจากผู้ที่เขาติดตามเท่านั้น",
			"thisUserAllowsChatOnlyFromMutualFollowing": "ผู้ใช้นี้รับแชตเฉพาะจากผู้ที่ติดตามซึ่งกันและกันทั้งสองฝ่ายเท่านั้น",
			"thisUserNotAllowedChatAnyone": "ผู้ใช้นี้ไม่รับแชตจากใครเลย",
			"chatAllowedUsers": "ผู้ที่อนุญาตให้แชตด้วย",
			"chatAllowedUsers_note": "ไม่ว่าจะตั้งค่ายังไง คุณยังสามารถแชตกับคนที่คุณส่งข้อความไปหาได้",
			"_chatAllowedUsers": {
				"everyone": "ใครก็ได้หมด",
				"followers": "เฉพาะผู้ติดตามเท่านั้น",
				"following": "เฉพาะผู้ที่ตัวเองติดตามเท่านั้น",
				"mutual": "เฉพาะผู้ใช้ที่ติดตามซึ่งกันและกันทั้งสองฝ่ายเท่านั้น",
				"none": "ไม่อนุญาตให้ใครเลย"
			}
		},
		"_emojiPalette": {
			"palettes": "จานสี",
			"enableSyncBetweenDevicesForPalettes": "เปิดใช้งานการซิงค์จานสีระหว่างอุปกรณ์",
			"paletteForMain": "จานสีหลักที่ใช้",
			"paletteForReaction": "จานสีที่ใช้ในการรีแอคชั่น"
		},
		"_settings": {
			"driveBanner": "สามารถจัดการและตั้งค่าไดรฟ์ ตรวจสอบการใช้งาน และตั้งค่าการอัปโหลดไฟล์ได้",
			"pluginBanner": "สามารถขยายความสามารถของไคลเอนต์ด้วยปลั๊กอินได้ ติดตั้ง ตั้งค่า และจัดการปลั๊กอินแต่ละตัวได้",
			"notificationsBanner": "สามารถตั้งค่าประเภทและขอบเขตของการแจ้งเตือนที่รับจากเซิร์ฟเวอร์ รวมถึงการแจ้งเตือนแบบพุช",
			"api": "API",
			"serviceConnection": "การเชื่อมต่อกับบริการ",
			"serviceConnectionBanner": "สามารถจัดการและตั้งค่าโทเค็นการเข้าถึงและ Webhook เพื่อเชื่อมต่อกับแอปหรือบริการภายนอกได้",
			"accountData": "ข้อมูลบัญชี",
			"accountDataBanner": "สามารถจัดการข้อมูลบัญชีได้โดยส่งออกหรือนำเข้าไฟล์เก็บถาวร",
			"muteAndBlockBanner": "สามารถตั้งค่าการซ่อนเนื้อหา และจำกัดการกระทำจากผู้ใช้เฉพาะรายได้",
			"accessibilityBanner": "สามารถปรับแต่งรูปลักษณ์และพฤติกรรมของไคลเอนต์เพื่อให้เหมาะกับการใช้งานของตนเองมากขึ้น",
			"privacyBanner": "สามารถตั้งค่าความเป็นส่วนตัวของบัญชี เช่น ขอบเขตการเผยแพร่เนื้อหา ความสามารถในการค้นหา และการอนุมัติผู้ติดตาม",
			"securityBanner": "สามารถตั้งค่าความปลอดภัยของบัญชี เช่น รหัสผ่าน วิธีการเข้าสู่ระบบ แอปยืนยันตัวตน Passkey เป็นต้น",
			"preferencesBanner": "คุณสามารถกำหนดค่าพฤติกรรมโดยรวมของไคลเอนต์ได้ตามความต้องการของคุณ",
			"appearanceBanner": "สามารถตั้งค่ารูปลักษณ์และวิธีการแสดงผลของไคลเอนต์ตามความชอบได้",
			"soundsBanner": "สามารถตั้งค่าเสียงที่จะเล่นบนไคลเอนต์ได้",
			"timelineAndNote": "ไทม์ไลน์และโน้ต",
			"makeEveryTextElementsSelectable": "อนุญาตให้เลือกข้อความทั้งหมดได้",
			"makeEveryTextElementsSelectable_description": "หากเปิดใช้งาน อาจทำให้ความสะดวกในการใช้งานลดลงในบางสถานการณ์",
			"useStickyIcons": "ทำให้ไอคอนเคลื่อนตามการเลื่อน",
			"enableHighQualityImagePlaceholders": "แสดงภาพตัวแทนคุณภาพสูง",
			"uiAnimations": "ภาพเคลื่อนไหวของ UI",
			"showNavbarSubButtons": "แสดงปุ่มรองบนแถบนำทาง",
			"ifOn": "เมื่อเปิดใช้งาน",
			"ifOff": "เมื่อปิดใช้งาน",
			"enableSyncThemesBetweenDevices": "ซิงค์ธีมที่ติดตั้งระหว่างอุปกรณ์",
			"enablePullToRefresh": "ดึงเพื่ออัปเดต",
			"enablePullToRefresh_description": "สำหรับเมาส์ ให้กดปุ่มล้อกลางค้างไว้แล้วลาก",
			"realtimeMode_description": "เชื่อมต่อกับเซิร์ฟเวอร์และอัปเดตเนื้อหาแบบเรียลไทม์ อาจทำให้ใช้ปริมาณข้อมูลและแบตเตอรี่มากขึ้นได้",
			"contentsUpdateFrequency": "ความถี่ในการดึงข้อมูลเนื้อหา",
			"contentsUpdateFrequency_description": "ยิ่งตั้งค่าสูง เนื้อหาจะอัปเดตแบบเรียลไทม์มากขึ้น แต่ประสิทธิภาพอาจลดลง และการใช้ข้อมูลกับแบตเตอรี่จะเพิ่มมากขึ้น",
			"contentsUpdateFrequency_description2": "เมื่อโหมดเรียลไทม์เปิดอยู่ เนื้อหาจะอัปเดตแบบเรียลไทม์โดยไม่ขึ้นกับการตั้งค่านี้",
			"showUrlPreview": "แสดงตัวอย่าง URL",
			"showAvailableReactionsFirstInNote": "แสดงรีแอคชั่นที่ใช้ได้ไว้หน้าสุด",
			"showPageTabBarBottom": "แสดงแท็บบาร์ของเพจที่ด้านล่าง",
			"emojiPaletteBanner": "สามารถบันทึกพรีเซ็ตเป็นจานสีเพื่อตรึงไว้ในตัวจิ้มเอโมจิ หรือปรับแต่งวิธีการแสดงผลของตัวจิ้มเอโมจิได้",
			"enableAnimatedImages": "เปิดใช้งานภาพเคลื่อนไหว",
			"settingsPersistence_title": "คงสภาพการตั้งค่า",
			"settingsPersistence_description1": "เมื่อเปิดใช้งานการคงสภาพการตั้งค่า จะช่วยป้องกันไม่ให้ข้อมูลการตั้งค่าสูญหายได้",
			"settingsPersistence_description2": "แต่ในบางสภาพแวดล้อม อาจไม่สามารถเปิดใช้งานได้",
			"_chat": {
				"showSenderName": "แสดงชื่อผู้ส่ง",
				"sendOnEnter": "กด Enter เพื่อส่ง"
			}
		},
		"_preferencesProfile": {
			"profileName": "ชื่อโปรไฟล์",
			"profileNameDescription": "กรุณาตั้งชื่อเพื่อระบุอุปกรณ์นี้",
			"profileNameDescription2": "เช่น: “คอมเครื่องหลัก”, “มือถือ” ฯลฯ",
			"manageProfiles": "จัดการโปรไฟล์",
			"shareSameProfileBetweenDevicesIsNotRecommended": "ไม่แนะนำให้ใช้โปรไฟล์เดียวกันร่วมกันบนหลายอุปกรณ์",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "หากมีรายการตั้งค่าที่ต้องการซิงก์ระหว่างหลายอุปกรณ์ โปรดเปิดใช้งานตัวเลือก “ซิงก์ระหว่างหลายอุปกรณ์” ในอุปกรณ์นั้นๆ ด้วย"
		},
		"_preferencesBackup": {
			"autoBackup": "สำรองโดยอัตโนมัติ",
			"restoreFromBackup": "คืนค่าจากข้อมูลสำรอง",
			"noBackupsFoundTitle": "ไม่พบข้อมูลสำรอง",
			"noBackupsFoundDescription": "ไม่พบข้อมูลสำรองที่สร้างโดยอัตโนมัติ แต่หากมีข้อมูลสำรองที่บันทึกด้วยตนเอง สามารถนำเข้ามาเพื่อกู้คืนได้",
			"selectBackupToRestore": "กรุณาเลือกข้อมูลสำรองที่ต้องการกู้คืน",
			"youNeedToNameYourProfileToEnableAutoBackup": "จำเป็นต้องตั้งชื่อโปรไฟล์ก่อนจึงจะเปิดใช้งานการสำรองข้อมูลอัตโนมัติได้",
			"autoPreferencesBackupIsNotEnabledForThisDevice": "ยังไม่ได้เปิดใช้งานการสำรองการตั้งค่าแบบอัตโนมัติบนอุปกรณ์นี้",
			"backupFound": "พบข้อมูลสำรองของการตั้งค่าแล้ว",
			"forceBackup": "บังคับสำรองการตั้งค่า"
		},
		"_accountSettings": {
			"makeNotesFollowersOnlyBefore": "แสดงโน้ตเก่าเฉพาะกับผู้ติดตามเท่านั้น",
			"makeNotesFollowersOnlyBeforeDescription": "ขณะที่เปิดฟังก์ชันนี้ โน้ตที่เก่ากว่าหรือเลยเวลาที่กำหนดจะแสดงเฉพาะกับผู้ติดตามเท่านั้น หากปิดใช้งาน สถานะการเปิดเผยจะกลับไปเป็นแบบเดิม",
			"makeNotesHiddenBefore": "ทำให้โน้ตเก่าทั้งหมดเป็นแบบส่วนตัว",
			"makeNotesHiddenBeforeDescription": "ขณะที่เปิดฟังก์ชันนี้ โน้ตที่เก่ากว่าหรือเลยเวลาที่กำหนดจะแสดงเฉพาะกับตนเอง (กลายเป็นแบบส่วนตัว) หากปิดใช้งาน สถานะการเปิดเผยจะกลับไปเป็นแบบเดิม",
			"mayNotEffectForFederatedNotes": "โน้ตที่ถูกรวมผ่านสหพันธ์จากเซิร์ฟเวอร์ระยะไกลอาจไม่ได้รับผลจากการตั้งค่านี้",
			"mayNotEffectSomeSituations": "ข้อจำกัดเหล่านี้เป็นเพียงการกรองเบื้องต้น ในบางกรณี เช่น การดูจากเซิร์ฟเวอร์อื่นหรือในระหว่างการตรวจสอบโดยผู้ดูแล อาจไม่สามารถใช้งานได้",
			"notesHavePassedSpecifiedPeriod": "โน้ตที่เลยเวลาที่กำหนดไว้แล้ว",
			"notesOlderThanSpecifiedDateAndTime": "โน้ตก่อนเวลาที่กำหนดไว้"
		},
		"_delivery": {
			"_type": {
				"softwareSuspended": "หยุดให้บริการ เนื่องจากเป็นซอฟต์แวร์ที่ถูกระงับการเผยแพร่"
			}
		},
		"_serverSettings": {
			"remoteNotesCleaning": "การล้างข้อมูลโพสต์จากระยะไกลโดยอัตโนมัติ",
			"remoteNotesCleaning_description": "เมื่อเปิดใช้งาน จะทำการล้างโพสต์จากระยะไกลเก่าที่ไม่ถูกอ้างอิง เป็นระยะ เพื่อลดการขยายตัวของฐานข้อมูล",
			"remoteNotesCleaningMaxProcessingDuration": "ระยะเวลาสูงสุดของการประมวลผลการล้างข้อมูล",
			"remoteNotesCleaningExpiryDaysForEachNotes": "จำนวนวันที่ต้องเก็บโน้ตไว้อย่างน้อย",
			"openRegistration": "เปิดให้สร้างบัญชีได้",
			"openRegistrationWarning": "การเปิดให้ลงทะเบียนมีความเสี่ยง แนะนำให้เปิดใช้งานเฉพาะในกรณีที่สามารถตรวจสอบเซิร์ฟเวอร์อย่างสม่ำเสมอและมีระบบรับมือกับปัญหาได้ทันท่วงที",
			"deliverSuspendedSoftware": "ซอฟต์แวร์ที่หยุดการเผยแพร่",
			"deliverSuspendedSoftwareDescription": "เนื่องจากเหตุผลด้านช่องโหว่ เป็นต้น สามารถหยุดการแจกจ่ายโดยระบุชื่อซอฟต์แวร์ของเซิร์ฟเวอร์และช่วงของเวอร์ชันได้ ข้อมูลเวอร์ชันนี้เป็นข้อมูลที่เซิร์ฟเวอร์ให้มา จึงไม่สามารถรับประกันความน่าเชื่อถือได้ สามารถใช้การระบุช่วงเวอร์ชันแบบ semver ได้ แต่ถ้าระบุเป็น >= 2024.3.1 จะไม่รวมเวอร์ชันแบบกำหนดเอง เช่น 2024.3.1-custom.0 จึงแนะนำให้ระบุเป็น >= 2024.3.1-0 ซึ่งเป็นการระบุแบบ prerelease",
			"singleUserMode": "โหมดผู้ใช้คนเดียว",
			"singleUserMode_description": "หากมีเพียงตัวเองคนเดียวที่ใช้เซิร์ฟเวอร์นี้ การเปิดใช้งานโหมดนี้จะช่วยปรับการทำงานให้เหมาะสมที่สุด",
			"signToActivityPubGet": "ลงนามในคำขอ GET",
			"signToActivityPubGet_description": "โดยปกติควรเปิดใช้งาน แต่หากพบปัญหาเกี่ยวกับการสื่อสารในสหพันธ์ การปิดใช้งานอาจช่วยแก้ไขได้ แต่ในบางกรณี เซิร์ฟเวอร์อาจไม่สามารถสื่อสารได้เลยหากปิดใช้งานนี้",
			"proxyRemoteFiles": "พร็อกซีไฟล์ระยะไกล",
			"proxyRemoteFiles_description": "เมื่อเปิดใช้งาน จะทำหน้าที่เป็นพร็อกซีสำหรับไฟล์จากระยะไกล ช่วยในการสร้างภาพขนาดย่อและปกป้องความเป็นส่วนตัวของผู้ใช้",
			"allowExternalApRedirect": "อนุญาตการเปลี่ยนเส้นทางการสืบค้นผ่าน ActivityPub",
			"allowExternalApRedirect_description": "เมื่อเปิดใช้งาน จะอนุญาตให้เซิร์ฟเวอร์อื่นสืบค้นเนื้อหาของบุคคลที่สามผ่านเซิร์ฟเวอร์นี้ได้ แต่มีความเสี่ยงที่อาจเกิดการปลอมแปลงเนื้อหา",
			"userGeneratedContentsVisibilityForVisitor": "ขอบเขตการเปิดเผยเนื้อหาที่ผู้ใช้สร้างต่อบุคคลที่ไม่ได้เข้าร่วม (แขก)",
			"userGeneratedContentsVisibilityForVisitor_description": "ช่วยป้องกันปัญหาที่อาจเกิดขึ้นจากเนื้อหาระยะไกลที่ไม่เหมาะสม ซึ่งอาจถูกเผยแพร่ออกสู่อินเทอร์เน็ตโดยไม่ตั้งใจผ่านเซิร์ฟเวอร์ของตนเอง โดยเฉพาะในกรณีที่การดูแลควบคุมไม่ทั่วถึง",
			"userGeneratedContentsVisibilityForVisitor_description2": "การเปิดเผยเนื้อหาทั้งหมดในเซิร์ฟเวอร์รวมทั้งเนื้อหาที่รับมาจากระยะไกลสู่สาธารณะบนอินเทอร์เน็ตโดยไม่มีข้อจำกัดใดๆ มีความเสี่ยงโดยเฉพาะอย่างยิ่งสำหรับผู้ชมที่ไม่เข้าใจลักษณะของระบบแบบกระจาย อาจทำให้เกิดความเข้าใจผิดคิดว่าเนื้อหาที่มาจากระยะไกลนั้นเป็นเนื้อหาที่สร้างขึ้นภายในเซิร์ฟเวอร์นี้ จึงควรใช้ความระมัดระวังอย่างมาก",
			"restartServerSetupWizardConfirm_title": "ต้องการเริ่มวิซาร์ดการตั้งค่าเซิร์ฟเวอร์ใหม่หรือไม่?",
			"restartServerSetupWizardConfirm_text": "การตั้งค่าบางส่วนในปัจจุบันจะถูกรีเซ็ต",
			"entrancePageStyle": "สไตล์ของหน้าเพจทางเข้า",
			"showTimelineForVisitor": "แสดงไทม์ไลน์",
			"showActivitiesForVisitor": "แสดงกิจกรรม",
			"_userGeneratedContentsVisibilityForVisitor": {
				"all": "ทั้งหมดสาธารณะ",
				"localOnly": "เผยแพร่เป็นสาธารณะเฉพาะเนื้อหาท้องถิ่น เนื้อหาระยะไกลให้เป็นส่วนตัว",
				"none": "ทั้งหมดส่วนตัว"
			}
		},
		"_role": {
			"preserveAssignmentOnMoveAccount": "โอนสถานะการมอบหมายไปยังบัญชีที่ย้ายไป",
			"preserveAssignmentOnMoveAccount_description": "เมื่อเปิดใช้งาน บัญชีที่ได้รับบทบาทนี้เมื่อถูกย้ายไปบัญชีใหม่ บทบาทนี้จะถูกถ่ายทอดไปยังบัญชีปลายทางด้วย",
			"_options": {
				"maxFileSize": "ขนาดไฟล์สูงสุดที่สามารถอัปโหลดได้",
				"maxFileSize_caption": "รีเวิร์สพร็อกซี, CDN และคอมโพเนนต์หน้าบ้านอื่นๆ อาจมีค่าการตั้งค่าของตนเอง",
				"canSearchUsers": "ค้นหาผู้ใช้",
				"canCreateChannel": "สร้างช่องใหม่",
				"chatAvailability": "อนุญาตให้แชต",
				"uploadableFileTypes": "ประเภทไฟล์ที่สามารถอัปโหลดได้",
				"uploadableFileTypes_caption": "สามารถระบุ MIME type ได้ โดยใช้การขึ้นบรรทัดใหม่เพื่อแยกหลายรายการ และสามารถใช้ดอกจัน (*) เพื่อระบุแบบไวลด์การ์ดได้ (เช่น: image/*)",
				"uploadableFileTypes_caption2": "ไฟล์บางประเภทอาจไม่สามารถระบุชนิดได้ หากต้องการอนุญาตไฟล์ลักษณะนั้น กรุณาเพิ่ม {x} ลงในรายการที่อนุญาต",
				"noteDraftLimit": "จำนวนโน้ตฉบับร่างที่สามารถสร้างได้บนฝั่งเซิร์ฟเวอร์",
				"scheduledNoteLimit": "จำนวนโพสต์กำหนดเวลาที่สร้างพร้อมกันได้",
				"watermarkAvailable": "มีฟังก์ชั่นลายน้ำให้เลือกใช้"
			}
		},
		"_theme": {
			"copyThemeCode": "คัดลอกรหัสธีม",
			"instanceTheme": "ธีมของเซิร์ฟเวอร์"
		},
		"_sfx": {
			"chatMessage": "ข้อความของแชต"
		},
		"_time": {
			"month": "เดือน"
		},
		"_permissions": {
			"read:chat": "อ่านแชต"
		},
		"_auth": {
			"accepted": "การเข้าถึงได้รับอนุญาต",
			"scopeUser": "กำลังดำเนินการในฐานะผู้ใช้ต่อไปนี้",
			"byClickingYouWillBeRedirectedToThisUrl": "หากอนุญาตการเข้าถึง ระบบจะเปลี่ยนเส้นทางไปยัง URL ด้านล่างโดยอัตโนมัติ",
			"alreadyAuthorized": "แอปพลิเคชันนี้ได้รับอนุญาตให้เข้าถึงแล้ว"
		},
		"_widgets": {
			"chat": "แชตเลย"
		},
		"_widgetOptions": {
			"showHeader": "แสดงส่วนหัว",
			"transparent": "ทำพื้นหลังโปรงใส",
			"height": "ความสูง",
			"_button": {
				"colored": "สี"
			},
			"_clock": {
				"size": "ขนาด",
				"thickness": "ความหนาเข็ม",
				"thicknessThin": "บาง",
				"thicknessMedium": "ปานกลาง",
				"thicknessThick": "หนา",
				"graduations": "ขีดบอกค่าบนหน้าปัด",
				"graduationDots": "จุด",
				"graduationArabic": "เลขอารบิก",
				"fadeGraduations": "เฟดหน้าปัด",
				"sAnimation": "การเคลื่อนไหวของเข็มวินาที",
				"sAnimationElastic": "สมจริง",
				"sAnimationEaseOut": "ลื่นๆ",
				"twentyFour": "ระบบ 24 ชั่วโมง",
				"labelTime": "เวลา",
				"labelTz": "เขตเวลา",
				"labelTimeAndTz": "เวลาและเขตเวลา",
				"timezone": "เขตเวลา",
				"showMs": "แสดงมิลลิวินาที",
				"showLabel": "แสดงป้าย"
			},
			"_jobQueue": {
				"sound": "เล่นเสียง"
			},
			"_rss": {
				"url": "URL ของฟีด RSS",
				"refreshIntervalSec": "ห้วงอัปเดต (วินาที)",
				"maxEntries": "จำนวนที่แสดงได้สูงสุด"
			},
			"_rssTicker": {
				"shuffle": "สุ่มลำดับ",
				"duration": "ความเร็วทิกเกอร์ (วินาที)",
				"reverse": "วิ่งไปอีกทาง"
			},
			"_birthdayFollowings": {
				"period": "ระยะเวลา"
			}
		},
		"_postForm": {
			"quitInspiteOfThereAreUnuploadedFilesConfirm": "มีไฟล์ที่ยังไม่ได้อัปโหลด ต้องการละทิ้งและปิดฟอร์มหรือไม่?",
			"uploaderTip": "ไฟล์ยังไม่ได้อัปโหลด สามารถตั้งค่าต่างๆ ได้จากเมนูของไฟล์ เช่น การเปลี่ยนชื่อ การครอปรูป การใส่ลายน้ำ และการบีบอัด ไฟล์จะถูกอัปโหลดโดยอัตโนมัติเมื่อโพสต์โน้ต",
			"showHowToUse": "แสดงวิธีใช้ฟอร์ม",
			"_howToUse": {
				"content_title": "เนื้อความ",
				"content_description": "ป้อนเนื้อหาที่จะโพสต์",
				"toolbar_title": "แถบเครื่องมือ",
				"toolbar_description": "สามารถแนบไฟล์หรือแบบสอบถาม ตั้งข้อความเกริ่นหรือแฮชแท็ก แทรกเอโมจิหรือการกล่าวถึง เป็นต้น",
				"account_title": "เมนูบัญชี",
				"account_description": "สามารถสลับบัญชีที่ใช้โพสต์ หรือดูรายการฉบับร่างและโพสต์กำหนดเวลาไว้ซึ่งบันทึกไว้ในบัญชีได้",
				"visibility_title": "การมองเห็น",
				"visibility_description": "สามารถตั้งค่าขอบเขตการเผยแพร่โน้ตได้",
				"menu_title": "เมนู",
				"menu_description": "สามารถบันทึกเป็นฉบับร่าง ตั้งเวลาการโพสต์ ตั้งค่ารีแอคชั่น และดำเนินการอื่นๆ ได้",
				"submit_title": "ปุ่มโพสต์",
				"submit_description": "กดปุ่มนั้นเพื่อโพสต์โน้ต หรือกด Ctrl + Enter / Cmd + Return เพื่อโพสต์ก็ได้เช่นกัน"
			}
		},
		"_notification": {
			"scheduledNotePosted": "โน้ตที่กำหนดเวลาไว้ได้ถูกโพสต์แล้ว",
			"scheduledNotePostFailed": "ล้มเหลวในการโพสต์โน้ตที่กำหนดเวลาไว้",
			"chatRoomInvitationReceived": "ได้รับคำเชิญเข้าร่วมห้องแชต",
			"createToken": "สร้างโทเค็นการเข้าถึงแล้ว",
			"createTokenDescription": "หากไม่ทราบสาเหตุของคำเชิญ กรุณาลบโทเค็นการเข้าถึงผ่านทาง “{text}”",
			"_types": {
				"scheduledNotePosted": "โพสต์กำหนดเวลาสำเร็จ",
				"scheduledNotePostFailed": "โพสต์กำหนดเวลาล้มเหลว",
				"chatRoomInvitationReceived": "เชิญเข้าห้องแชต",
				"createToken": "สร้างโทเค็นการเข้าถึง"
			}
		},
		"_deck": {
			"columnGap": "ช่องห่างระว่างคอลัมน์",
			"deckMenuPosition": "ตำแหน่งเมนูเด็ค",
			"navbarPosition": "ตำแหน่งของแถบนำทาง",
			"enableSyncBetweenDevicesForProfiles": "เปิดใช้งานการซิงค์ข้อมูลโปรไฟล์ระหว่างอุปกรณ์",
			"showHowToUse": "แสดงวิธีใช้ UI",
			"_howToUse": {
				"addColumn_title": "เพิ่มคอลัมน์",
				"addColumn_description": "สามารถเลือกประเภทของคอลัมน์แล้วเพิ่มได้",
				"settings_title": "ตั้งค่า UI",
				"settings_description": "สามารถตั้งค่ารายละเอียดของ UI แบบเด็คได้",
				"switchProfile_title": "สลับโปรไฟล์",
				"switchProfile_description": "สามารถบันทึกเลย์เอาต์ของ UI เป็นโปรไฟล์ และสลับใช้งานได้ทุกเมื่อ"
			},
			"_columns": {
				"clip": "คลิป",
				"chat": "แชตเลย"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "ล้างคิว",
			"promoteQueue": "ดันงานในคิวอีกครั้ง",
			"deleteChatRoom": "ลบห้องแชต",
			"updateProxyAccountDescription": "อัปเดตคำอธิบายของบัญชีพร็อกซี"
		},
		"_fileViewer": {
			"usage": "ใช้แล้ว"
		},
		"_dataSaver": {
			"_urlPreviewThumbnail": {
				"title": "ซ่อนภาพขนาดย่อของการแสดงตัวอย่าง URL",
				"description": "ภาพขนาดย่อของการตัวอย่าง URL จะไม่ถูกโหลดอีกต่อไป"
			},
			"_disableUrlPreview": {
				"title": "ปิดการใช้งานแสดงตัวอย่าง URL",
				"description": "ปิดฟังก์ชันแสดงตัวอย่าง URL แตกต่างจากการซ่อนเพียงภาพขนาดย่อ ฟังก์ชันนี้จะช่วยลดการโหลดข้อมูลจากลิงก์ปลายทางทั้งหมด"
			}
		},
		"_urlPreviewSetting": {
			"allowRedirect": "อนุญาตการเปลี่ยนเส้นทางไปยังปลายทางของการแสดงตัวอย่าง",
			"allowRedirectDescription": "ตั้งค่าว่าจะติดตามลิงก์ที่เปลี่ยนเส้นทาง (redirect) เพื่อแสดงตัวอย่างหรือไม่ เมื่อมีการป้อน URL ที่มีการเปลี่ยนเส้นทาง หากปิดการใช้งาน จะช่วยประหยัดทรัพยากรของเซิร์ฟเวอร์ แต่จะไม่สามารถแสดงเนื้อหาจากปลายทางที่เปลี่ยนเส้นทางได้"
		},
		"_gridComponent": {
			"_error": {
				"requiredValue": "ค่านี้จำเป็นต้องกรอก",
				"columnTypeNotSupport": "การตรวจสอบค่าด้วย regex รองรับเฉพาะคอลัมน์ที่เป็น type:text",
				"patternNotMatch": "ค่านี้ไม่ตรงกับรูปแบบ {pattern}",
				"notUnique": "ค่านี้ต้องไม่ซ้ำกับค่าที่มีอยู่"
			}
		},
		"_roleSelectDialog": {
			"notSelected": "ยังไม่มีการเลือก"
		},
		"_customEmojisManager": {
			"_gridCommon": {
				"copySelectionRows": "คัดลอกแถวที่เลือกไว้",
				"copySelectionRanges": "คัดลือกที่เลือกไว้",
				"deleteSelectionRows": "ลบแถวที่เลือกไว้",
				"deleteSelectionRanges": "ล้างค่าช่วงที่เลือก",
				"searchSettings": "ตั้งค่าการค้นหา",
				"searchSettingCaption": "ตั้งค่าเงื่อนไขการค้นหาอย่างละเอียด",
				"searchLimit": "จำนวนรายการที่แสดง",
				"sortOrder": "ลำดับการเรียง",
				"registrationLogs": "ปูมการลงทะเบียน",
				"registrationLogsCaption": "จะแสดงปูมเมื่อมีการอัปเดตหรือลบเอโมจิ หากดำเนินการอัปเดต/ลบ หรือเปลี่ยนหน้า/รีโหลด หน้านี้ ปูมจะหายไป",
				"alertEmojisRegisterFailedDescription": "การอัปเดตหรือลบเอโมจิล้มเหลว กรุณาตรวจสอบรายละเอียดในปูมการลงทะเบียน"
			},
			"_logs": {
				"showSuccessLogSwitch": "แสดงปูมที่สำเร็จ",
				"failureLogNothing": "ไม่มีปูมความล้มเหลว",
				"logNothing": "ไม่มีปูม"
			},
			"_remote": {
				"selectionRowDetail": "รายละเอียดของแถวที่เลือก",
				"importSelectionRows": "นำเข้าแถวที่เลือก",
				"importSelectionRangesRows": "นำเข้าแถวในช่วงที่เลือก",
				"importEmojisButton": "นำเข้าเอโมจิที่ทำเครื่องหมายไว้",
				"confirmImportEmojisTitle": "นำเข้าเอโมจิ",
				"confirmImportEmojisDescription": "จะนำเข้าเอโมจิ {count} รายการที่ได้รับจากระยะไกล ทั้งนี้โปรดระมัดระวังเรื่องสิทธิ์การใช้งานเอโมจิ ดำเนินการหรือไม่?"
			},
			"_local": {
				"tabTitleList": "รายการเอโมจิที่ลงทะเบียนไว้แล้ว",
				"tabTitleRegister": "ลงทะเบียนเอโมจิ",
				"_list": {
					"emojisNothing": "ยังไม่มีเอโมจิที่ลงทะเบียนไว้",
					"markAsDeleteTargetRows": "กำหนดแถวที่เลือกให้เป็นรายการสำหรับลบ",
					"markAsDeleteTargetRanges": "กำหนดช่วงแถวที่เลือกให้เป็นรายการสำหรับลบ",
					"alertUpdateEmojisNothingDescription": "ไม่มีการเปลี่ยนแปลงเอโมจิ",
					"alertDeleteEmojisNothingDescription": "ไม่มีเอโมจิที่อยู่ในรายการสำหรับลบ",
					"confirmMovePage": "ต้องการเปลี่ยนหน้าหรือไม่?",
					"confirmChangeView": "ต้องการเปลี่ยนการแสดงผลหรือไม่?",
					"confirmUpdateEmojisDescription": "จะอัปเดตเอโมจิ {count} รายการ ดำเนินการหรือไม่?",
					"confirmDeleteEmojisDescription": "จะลบเอโมจิที่ถูกทำเครื่องหมายไว้  {count} รายการ ดำเนินการหรือไม่?",
					"confirmResetDescription": "การเปลี่ยนแปลงทั้งหมดที่ทำมาจะถูกรีเซ็ต",
					"confirmMovePageDesciption": "มีการเปลี่ยนแปลงเอโมจิในหน้านี้ หากเปลี่ยนหน้าโดยไม่บันทึก การเปลี่ยนแปลงทั้งหมดจะถูกละทิ้ง",
					"dialogSelectRoleTitle": "ค้นหาบทบาทที่ตั้งค่าไว้ด้วยเอโมจิ"
				},
				"_register": {
					"uploadSettingTitle": "ตั้งค่าการอัปโหลด",
					"uploadSettingDescription": "สามารถกำหนดพฤติกรรมขณะอัปโหลดเอโมจิจากหน้าจอนี้ได้",
					"directoryToCategoryLabel": "ป้อนชื่อไดเรกทอรีเป็น \"category\"",
					"directoryToCategoryCaption": "เมื่อทำการลากและวางไดเรกทอรี ชื่อจะถูกป้อนเป็น \"category\"",
					"confirmRegisterEmojisDescription": "จะลงทะเบียนเอโมจิที่แสดงในรายการเป็นเอโมจิแบบกำหนดเองใหม่\nดำเนินการต่อหรือไม่? (เพื่อหลีกเลี่ยงภาระโหลดหนัก ระบบจะสามารถลงทะเบียนเอโมจิได้สูงสุด {count} รายการต่อครั้ง)",
					"confirmClearEmojisDescription": "ต้องการยกเลิกการแก้ไขและล้างรายการเอโมจิที่แสดงอยู่หรือไม่?",
					"confirmUploadEmojisDescription": "จะอัปโหลดไฟล์ {count} รายการที่ลากและวางไปยังไดรฟ์ ดำเนินการหรือไม่?"
				}
			}
		},
		"_selfXssPrevention": {
			"warning": "คำเตือน",
			"title": "“ข้อความที่บอกให้วางบางอย่างในหน้าจอนี้” ทั้งหมดเป็นการหลอกลวง",
			"description1": "ถ้าวางบางอย่างที่นี่ อาจทำให้ผู้ไม่หวังดีเข้าควบคุมบัญชี หรือขโมยข้อมูลส่วนตัวได้",
			"description2": "ถ้าไม่เข้าใจอย่างชัดเจนว่าสิ่งที่กำลังจะวางคืออะไร %cให้หยุดการทำงานทันทีแล้วปิดหน้าต่างนี้",
			"description3": "ดูรายละเอียดเพิ่มเติมได้ที่นี่: {link}"
		},
		"_followRequest": {
			"recieved": "คำขอที่ได้รับ",
			"sent": "คำที่ส่งไป"
		},
		"_remoteLookupErrors": {
			"_federationNotAllowed": {
				"title": "ไม่สามารถสื่อสารกับเซิร์ฟเวอร์นี้ได้",
				"description": "การสื่อสารกับเซิร์ฟเวอร์นี้อาจถูกปิดใช้งาน หรือเซิร์ฟเวอร์นี้อาจจะได้บล็อกคุณ หรือคุณอาจจะได้บล็อกเซิร์ฟเวอร์นี้อยู่\nกรุณาติดต่อผู้ดูแลระบบเซิร์ฟเวอร์เพื่อสอบถามรายละเอียดเพิ่มเติม"
			},
			"_uriInvalid": {
				"title": "URI ไม่ถูกต้อง",
				"description": "มีปัญหาเกี่ยวกับ URI ที่ป้อน โปรดตรวจสอบว่าไม่มีอักขระที่ไม่สามารถใช้กับ URI"
			},
			"_requestFailed": {
				"title": "การร้องขอล้มเหลว",
				"description": "การสื่อสารกับเซิร์ฟเวอร์นี้ล้มเหลว เซิร์ฟเวอร์ปลายทางอาจล่ม หรืออาจป้อน URI ที่ไม่ถูกต้องหรือไม่มีอยู่"
			},
			"_responseInvalid": {
				"title": "ข้อมูลตอบสนองกลับไม่ถูกต้อง",
				"description": "สามารถเชื่อมต่อกับเซิร์ฟเวอร์นี้ได้ แต่ข้อมูลที่ได้รับไม่ถูกต้อง หากกำลังดึงข้อมูลจากเซิร์ฟเวอร์บุคคลที่สาม โปรดใช้ URI ที่สามารถดึงข้อมูลได้จากเซิร์ฟเวอร์ต้นทางโดยตรง"
			},
			"_noSuchObject": {
				"description": "ไม่พบทรัพยากรที่ร้องขอ กรุณาตรวจสอบ URI อีกครั้ง"
			}
		},
		"_captcha": {
			"verify": "กรุณาผ่าน CAPTCHA",
			"testSiteKeyMessage": "สามารถดูตัวอย่างได้โดยป้อนค่าทดสอบใน site key และ secret key\nดูรายละเอียดเพิ่มเติมได้ที่หน้าด้านล่างนี้",
			"_error": {
				"_requestFailed": {
					"title": "การร้องขอ CAPTCHA ล้มเหลว",
					"text": "โปรดลองใหม่ภายหลัง หรือ ตรวจสอบการตั้งค่าอีกครั้ง"
				},
				"_verificationFailed": {
					"title": "การยืนยัน CAPTCHA ล้มเหลว",
					"text": "กรุณาตรวจสอบอีกครั้งว่าการตั้งค่าถูกต้องหรือไม่"
				},
				"_unknown": {
					"title": "CAPTCHA เกิดข้อผิดพลาด",
					"text": "เกิดข้อผิดพลาดที่ไม่คาดคิด"
				}
			}
		},
		"_bootErrors": {
			"title": "การโหลดล้มเหลว",
			"serverError": "หากปัญหายังคงอยู่แม้ว่าจะรอสักครู่แล้วโหลดหน้าใหม่อีกครั้ง โปรดติดต่อผู้ดูแลระบบเซิร์ฟเวอร์พร้อมรหัสข้อผิดพลาดต่อไปนี้",
			"solution": "สิ่งต่อไปนี้อาจช่วยแก้ไขปัญหาได้",
			"solution1": "อัปเดตเบราว์เซอร์และระบบปฏิบัติการเป็นรุ่นล่าสุด",
			"solution2": "ปิดใช้งานตัวบล็อกโฆษณา",
			"solution3": "ล้างแคชเบราว์เซอร์",
			"solution4": "(Tor Browser) ตั้งค่า dom.webaudio.enabled เป็น true",
			"otherOption": "ตัวเลือกเพิ่มเติม",
			"otherOption1": "ลบการตั้งค่าและแคชของไคลเอนต์",
			"otherOption2": "เริ่มใช้งานไคลเอนต์แบบง่าย",
			"otherOption3": "เปิดเครื่องมือซ่อมแซม",
			"otherOption4": "เริ่มทำงาน Misskey ในโหมดปลอดภัย"
		},
		"_search": {
			"searchScopeServer": "ระบุเซิร์ฟเวอร์",
			"pleaseEnterServerHost": "กรุณากรอกโฮสต์ของเซิร์ฟเวอร์",
			"pleaseSelectUser": "กรุณาเลือกผู้ใช้",
			"serverHostPlaceholder": "ตัวอย่าง: misskey.example.com"
		},
		"_serverSetupWizard": {
			"installCompleted": "การติดตั้ง Misskey เสร็จสมบูรณ์แล้ว!",
			"firstCreateAccount": "ขั้นแรก ให้สร้างบัญชีผู้ดูแลระบบ",
			"accountCreated": "บัญชีผู้ดูแลระบบถูกสร้างขึ้นแล้ว!",
			"serverSetting": "การตั้งค่าเซิร์ฟเวอร์",
			"youCanEasilyConfigureOptimalServerSettingsWithThisWizard": "สามารถตั้งค่าเซิร์ฟเวอร์ได้อย่างง่ายดายด้วยวิซาร์ดนี้",
			"settingsYouMakeHereCanBeChangedLater": "สามารถเปลี่ยนแปลงการตั้งค่าเหล่านี้ในภายหลังได้",
			"howWillYouUseMisskey": "ต้องการใช้ Misskey อย่างไร?",
			"_use": {
				"single": "เซิร์ฟเวอร์คนเดียว",
				"single_description": "ใช้งานเป็นเซิร์ฟเวอร์ส่วนตัวสำหรับตัวเองคนเดียว",
				"single_youCanCreateMultipleAccounts": "แม้จะใช้งานเป็นเซิร์ฟเวอร์ส่วนตัวสำหรับคนเดียว ก็สามารถสร้างบัญชีผู้ใช้หลายบัญชีได้ตามความจำเป็น",
				"group": "เซิร์ฟเวอร์กลุ่ม",
				"group_description": "เชิญผู้ใช้ที่เชื่อถือได้ มาเข้าร่วมใช้งานแบบหลายคน",
				"open": "เซิร์ฟเวอร์สาธารณะ",
				"open_description": "เปิดรับผู้ใช้จำนวนมากแบบไม่จำกัด"
			},
			"openServerAdvice": "การเปิดรับผู้ใช้จำนวนมากมีความเสี่ยง ควรบริหารจัดการด้วยระบบดูแลที่เข้มงวดเพื่อรับมือกับปัญหาที่อาจเกิดขึ้น",
			"openServerAntiSpamAdvice": "เพื่อป้องกันไม่ให้เซิร์ฟเวอร์ของตนกลายเป็นแหล่งส่งสแปม ควรเปิดใช้งานฟีเจอร์ป้องกันบอต เช่น reCAPTCHA และใส่ใจเรื่องความปลอดภัยอย่างเคร่งครัด",
			"howManyUsersDoYouExpect": "คาดว่าจะมีผู้ใช้งานประมาณกี่คน?",
			"_scale": {
				"small": "น้อยกว่า 100 คน (ขนาดเล็ก)",
				"medium": "เกิน 100 คน แต่น้อยกว่า 1000 คน (ขนาดกลาง)",
				"large": "เกิน 1000 คน (ขนาดใหญ่)"
			},
			"largeScaleServerAdvice": "เซิร์ฟเวอร์ขนาดใหญ่อาจต้องการความรู้ด้านโครงสร้างพื้นฐานขั้นสูง เช่น การบาลานซ์โหลด หรือการทำสำเนาฐานข้อมูล",
			"doYouConnectToFediverse": "เชื่อมต่อกับ Fediverse หรือไม่?",
			"doYouConnectToFediverse_description1": "หากเชื่อมต่อกับเครือข่ายที่ประกอบด้วยเซิร์ฟเวอร์แบบกระจาย (Fediverse) จะสามารถแลกเปลี่ยนเนื้อหากับเซิร์ฟเวอร์อื่นๆ ได้",
			"doYouConnectToFediverse_description2": "การเชื่อมต่อกับ Fediverse เรียกว่า “สหพันธ์”",
			"youCanConfigureMoreFederationSettingsLater": "หลังจากนี้ยังสามารถตั้งค่าแบบขั้นสูง เช่น การกำหนดเซิร์ฟเวอร์ที่อนุญาตให้สหพันธ์ต่อกันได้เพิ่มเติม",
			"remoteContentsCleaning": "การล้างข้อมูลเนื้อหาที่ได้รับโดยอัตโนมัติ",
			"remoteContentsCleaning_description": "เมื่อมีการเชื่อมโยงสหพันธ์ จะได้รับเนื้อหาเป็นจำนวนมากอย่างต่อเนื่อง เมื่อเปิดใช้งานการล้างข้อมูลอัตโนมัติ จะทำการลบเนื้อหาเก่าที่ไม่ถูกอ้างอิง ไปจากเซิร์ฟเวอร์โดยอัตโนมัติ เพื่อประหยัดพื้นที่จัดเก็บข้อมูล",
			"adminInfo": "ข้อมูลผู้ดูแลระบ",
			"adminInfo_description": "ตั้งค่าข้อมูลผู้ดูแลระบบที่จะใช้รับคำถามและติดต่อ",
			"adminInfo_mustBeFilled": "หากเปิดใช้เซิร์ฟเวอร์สาธารณะ หรือเปิดใช้งานสหพันธ์ จะต้องกรอกข้อมูลนี้",
			"followingSettingsAreRecommended": "แนะนำให้ตั้งค่าตามด้านล่างนี้",
			"applyTheseSettings": "ใช้การตั้งค่านี้",
			"skipSettings": "ข้ามการตั้งค่า",
			"settingsCompleted": "การตั้งค่าเสร็จสมบูรณ์แล้ว!",
			"settingsCompleted_description": "ขอบคุณที่สละเวลามาตั้งค่า ตอนนี้เซิร์ฟเวอร์พร้อมใช้งานได้ทันที",
			"settingsCompleted_description2": "การตั้งค่าเซิร์ฟเวอร์อย่างละเอียดสามารถทำได้จาก “แผงควบคุม”",
			"donationRequest": "คำขอรับบริจาค",
			"_donationRequest": {
				"text1": "Misskey เป็นซอฟต์แวร์ฟรีที่พัฒนาโดยอาสาสมัคร",
				"text2": "เพื่อให้การพัฒนางานนี้สามารถดำเนินต่อไปได้ในอนาคต หากไม่เป็นการรบกวน รบกวนพิจารณาร่วมสมทบทุนด้วยนะคะ",
				"text3": "นอกจากนี้ยังมีสิทธิพิเศษสำหรับผู้สนับสนุนอีกด้วยค่ะ"
			}
		},
		"_uploader": {
			"editImage": "แก้ไขรูปภาพ",
			"compressedToX": "บีบอัดเป็น {x}",
			"savedXPercent": "ประหยัดไป {x}%",
			"abortConfirm": "มีไฟล์ที่ยังไม่ได้อัปโหลด ต้องการยกเลิกหรือไม่?",
			"doneConfirm": "มีไฟล์ที่ยังไม่ได้อัปโหลด ต้องการดำเนินการให้เสร็จสิ้นหรือไม่?",
			"maxFileSizeIsX": "ขนาดไฟล์สูงสุดที่สามารถอัปโหลดได้คือ {x}",
			"allowedTypes": "ประเภทไฟล์ที่สามารถอัปโหลดได้",
			"tip": "ยังไม่มีไฟล์ถูกอัปโหลด สามารถ ตรวจสอบ ลบชื่อไฟล์ บีบอัด หรือครอปตัดภาพ ก่อนอัปโหลดได้ในหน้านี้ เมื่อพร้อมแล้วให้กดปุ่ม “อัปโหลด” เพื่อเริ่มการอัปโหลด"
		},
		"_clientPerformanceIssueTip": {
			"title": "หากรู้สึกว่าแบตเตอรี่หมดเร็ว",
			"makeSureDisabledAdBlocker": "โปรดปิดการใช้งานตัวบล็อกโฆษณา",
			"makeSureDisabledAdBlocker_description": "ตัวบล็อกโฆษณาอาจส่งผลต่อประสิทธิภาพ โปรดตรวจสอบว่าไม่ได้เปิดใช้งานผ่านฟังก์ชันของระบบปฏิบัติการ เบราว์เซอร์ หรือส่วนเสริมใดๆ",
			"makeSureDisabledCustomCss": "โปรดปิดการใช้งาน CSS แบบกำหนดเอง",
			"makeSureDisabledCustomCss_description": "การเขียนทับสไตล์อาจส่งผลต่อประสิทธิภาพ โปรดตรวจสอบว่าไม่มี CSS แบบกำหนดเองหรือส่วนเสริมที่แก้ไขสไตล์เปิดใช้งานอยู่",
			"makeSureDisabledAddons": "โปรดปิดการใช้งานส่วนเสริม",
			"makeSureDisabledAddons_description": "ส่วนเสริมบางตัวอาจรบกวนการทำงานของไคลเอนต์และทำให้ประสิทธิภาพลดลง กรุณาลองปิดส่วนเสริมในเบราว์เซอร์แล้วตรวจสอบอีกครั้ง"
		},
		"_clip": {
			"tip": "คลิปเป็นฟังก์ชันที่สามารถรวมโน้ตเข้าด้วยกัน"
		},
		"_userLists": {
			"tip": "สามารถสร้างรายชื่อที่มีผู้ใช้ใดก็ได้ เมื่อสร้างแล้ว รายชื่อนั้นจะแสดงเป็นไทม์ไลน์ได้"
		},
		"watermark": "ลายน้ำ",
		"defaultPreset": "พรีเซ็ตเริ่มต้น",
		"_watermarkEditor": {
			"tip": "สามารถเพิ่มลายน้ำ เช่น ข้อมูลเครดิต ลงในภาพได้",
			"quitWithoutSaveConfirm": "ต้องการออกโดยไม่บันทึกหรือไม่?",
			"driveFileTypeWarn": "ไม่รองรับไฟล์นี้",
			"driveFileTypeWarnDescription": "กรุณาเลือกไฟล์ภาพ",
			"title": "แก้ไขลายน้ำ",
			"cover": "ซ้อนทับทั่วทั้งพื้นที่",
			"repeat": "ปูให้เต็มพื้นที่",
			"preserveBoundingRect": "ปรับไม่ให้ล้นขอบเมื่อหมุน",
			"opacity": "ความทึบแสง",
			"scale": "ขนาด",
			"text": "ข้อความ",
			"qr": "QR โค้ด",
			"position": "ตำแหน่ง",
			"margin": "ระยะขอบ",
			"type": "รูปแบบ",
			"image": "รูปภาพ",
			"advanced": "ขั้นสูง",
			"angle": "แองเกิล",
			"stripe": "ริ้ว",
			"stripeWidth": "ความกว้างเส้น",
			"stripeFrequency": "จำนวนเส้น",
			"polkadot": "ลายจุด",
			"checker": "ช่องตาราง",
			"polkadotMainDotOpacity": "ความทึบของจุดหลัก",
			"polkadotMainDotRadius": "ขนาดของจุดหลัก",
			"polkadotSubDotOpacity": "ความทึบของจุดรอง",
			"polkadotSubDotRadius": "ขนาดของจุดรอง",
			"polkadotSubDotDivisions": "จำนวนจุดรอง",
			"leaveBlankToAccountUrl": "เว้นว่างไว้หากต้องการใช้ URL ของบัญชีแทน",
			"failedToLoadImage": "โหลดภาพล้มเหลว"
		},
		"_imageEffector": {
			"title": "เอฟเฟกต์",
			"addEffect": "เพิ่มเอฟเฟกต์",
			"discardChangesConfirm": "ต้องการทิ้งการเปลี่ยนแปลงแล้วออกหรือไม่?",
			"failedToLoadImage": "โหลดภาพล้มเหลว",
			"_fxs": {
				"chromaticAberration": "ความคลาดสี",
				"glitch": "กลิตช์",
				"mirror": "กระจก",
				"invert": "กลับสี",
				"grayscale": "ขาวดำเทา",
				"blur": "มัว",
				"pixelate": "โมเสก",
				"colorAdjust": "ปรับแก้สี",
				"colorClamp": "บีบอัดสี",
				"colorClampAdvanced": "บีบอัดสี (ขั้นสูง)",
				"distort": "บิดเบี้ยว",
				"threshold": "สองสี",
				"zoomLines": "เส้นความเข้มข้น",
				"stripe": "ริ้ว",
				"polkadot": "ลายจุด",
				"checker": "ช่องตาราง",
				"blockNoise": "บล็อกที่มีการรบกวน",
				"tearing": "ฉีกขาด",
				"fill": "เติมเต็ม"
			},
			"_fxProps": {
				"angle": "แองเกิล",
				"scale": "ขนาด",
				"size": "ขนาด",
				"radius": "รัศสี",
				"samples": "จำนวนตัวอย่าง",
				"offset": "ตำแหน่ง",
				"color": "สี",
				"opacity": "ความทึบแสง",
				"normalize": "นอร์มัลไลซ์",
				"amount": "จำนวน",
				"lightness": "สว่าง",
				"contrast": "คอนทราสต์",
				"hue": "HUE",
				"brightness": "ความสว่าง",
				"saturation": "ความอิ่มตัว",
				"max": "สูงสุด",
				"min": "ต่ำสุด",
				"direction": "ทิศทาง",
				"phase": "ระยะ",
				"frequency": "ความถี่",
				"strength": "ความแรง",
				"glitchChannelShift": "ความเคลื่อน",
				"seed": "ซีด",
				"redComponent": "ส่วนสีแดง",
				"greenComponent": "ส่วนสีเขียว",
				"blueComponent": "ส่วนสีน้ำเงิน",
				"threshold": "เทรชโฮลด์",
				"centerX": "กลาง X",
				"centerY": "กลาง Y",
				"density": "ความหนาทึบ",
				"zoomLinesOutlineThickness": "ความหนาของเงาเส้น",
				"zoomLinesMaskSize": "ขนาดพื้นที่ตรงกลาง",
				"circle": "ทรงกลม"
			}
		},
		"drafts": "ร่าง",
		"_drafts": {
			"select": "เลือกฉบับร่าง",
			"cannotCreateDraftAnymore": "ถึงจำนวนจำกัดที่ฉบับร่างที่สามารถสร้างได้แล้ว",
			"cannotCreateDraft": "ไม่สามารถสร้างฉบับร่างด้วยเนื้อหานี้ได้",
			"delete": "ลบฉบับร่าง",
			"deleteAreYouSure": "ต้องการลบฉบับร่างหรือไม่?",
			"noDrafts": "ไม่มีฉบับร่าง",
			"replyTo": "ตอบกลับ {user}",
			"quoteOf": "อ้างอิงถึงโน้ตของ {user}",
			"postTo": "โพสต์ไปยัง {channel}",
			"saveToDraft": "บันทึกเป็นฉบับร่าง",
			"restoreFromDraft": "คืนค่าจากฉบับร่าง",
			"restore": "กู้คืน",
			"listDrafts": "รายการฉบับร่าง",
			"schedule": "โพสต์กำหนดเวลา",
			"listScheduledNotes": "รายการโน้ตที่กำหนดเวลาไว้",
			"cancelSchedule": "ยกเลิกกำหนดเวลา"
		},
		"qr": "QR โค้ด",
		"_qr": {
			"showTabTitle": "แสดงผล",
			"readTabTitle": "แสกน",
			"shareTitle": "{name}{acct}",
			"shareText": "โปรดติดตามฉันบน Fediverse ด้วย!",
			"chooseCamera": "เลือกกล้อง",
			"cannotToggleFlash": "ไม่สามารถเลือกแสงแฟลชได้",
			"turnOnFlash": "ปิดแสงแฟลช",
			"turnOffFlash": "เปิดแสงแฟลช",
			"startQr": "เริ่มตัวอ่าน QR โค้ด",
			"stopQr": "หยุดตัวอ่าน QR โค้ด",
			"noQrCodeFound": "ไม่พบ QR โค้ด",
			"scanFile": "สแกนภาพจากอุปกรณ์",
			"raw": "ข้อความ",
			"mfm": "MFM"
		}
	},
	"tr-TR": {
		"cancelFollowRequestConfirm": "{name} adlı kişiye gönderdiğiniz takip isteğini iptal etmek ister misiniz?",
		"rejectFollowRequestConfirm": "{name} adlı kullanıcının takip isteğini reddetmek istiyor musunuz?",
		"preprocessing": "Hazırlık aşamasında",
		"readAllChatMessages": "Tüm mesajları okundu olarak işaretle",
		"unselectFolder": "Klasör seçimini kaldır",
		"dropHereToUpload": "Yüklemek için dosyalarınızı buraya sürükleyin.",
		"showMediaListByGridInWideArea": "Ekran genişliği geniş olduğunda, medya listesi yatay olarak görüntülenecektir.",
		"disableShowingAnimatedImages_caption": "Bu ayara rağmen animasyonlu görüntüler oynatılmıyorsa, bunun nedeni tarayıcınızın veya işletim sisteminizin erişilebilirlik ayarları veya güç tasarrufu ayarlarından kaynaklanan parazit olabilir.",
		"pleaseAllowPushNotification": "Lütfen tarayıcı ayarlarınızdan bildirimlere izin verin.",
		"browserPushNotificationDisabled": "Bildirim gönderme izni alınamadı.",
		"browserPushNotificationDisabledDescription": "{serverName} sunucusundan bildirim gönderme izniniz yok. Lütfen tarayıcı ayarlarınızdan bildirimlere izin verin ve tekrar deneyin.",
		"cannotPreview": "Önizleme yapılamadı",
		"custom": "Özel",
		"usersSearchNotAvailable": "Kullanıcı araması mevcut değildir.",
		"showRoleBadgesOfRemoteUsers": "Uzaktan kullanıcılara verilen rol rozetlerini görüntüle",
		"emailVerificationFailedError": "E-posta adresi doğrulanırken bir sorun oluştu. Bağlantının geçerlilik süresi dolmuş olabilir.",
		"draftsAndScheduledNotes": "Taslaklar ve planlanmış gönderiler",
		"directMessage": "Kullanıcıyla sohbet et",
		"directMessage_short": "Mesaj",
		"defaultCompressionLevel": "Varsayılan sıkıştırma seviyesi",
		"defaultCompressionLevel_description": "Ayarı düşürmek kaliteyi koruyacak ancak dosya boyutunu artıracaktır. <br> Ayarı yükseltmek dosya boyutunu küçültecek ancak kaliteyi düşürecektir.",
		"thankYouForTestingBeta": "Beta sürümünü test ettiğin için teşekkür ederiz!",
		"createUserSpecifiedNote": "Kullanıcı tarafından belirtilen notlar oluşturun",
		"scheduleToPostOnX": "{x} için bir gönderi planla",
		"scheduledToPostOnX": "{x} için bir gönderi planlandı.",
		"schedule": "rezervasyon",
		"scheduled": "rezervasyon",
		"widgets": "Widget'lar",
		"deviceInfo": "Cihaz Bilgileri",
		"deviceInfoDescription": "Teknik bir sorunuz olduğunda, aşağıdaki bilgileri eklemeniz sorunun çözülmesine yardımcı olabilir.",
		"youAreAdmin": "Siz yöneticisiniz.",
		"frame": "Çerçeve",
		"presets": "Ön ayar",
		"zeroPadding": "Sıfır doldurma",
		"nothingToConfigure": "Ayarlar seçeneği bulunmamaktadır.",
		"viewRenotedChannel": "Show renoted channel",
		"previewingThemeRestore": "Geri yükle",
		"_imageEditing": {
			"_vars": {
				"caption": "Dosya başlığı",
				"filename": "Dosya adı",
				"filename_without_ext": "Uzantısız dosya adları",
				"year": "Çekim yılı",
				"month": "Çekim ayı",
				"day": "Çekim tarihi",
				"hour": "Fotoğrafın çekildiği zaman (saat)",
				"minute": "Çekim süresi (dakika)",
				"second": "Çekim süresi (saniye)",
				"camera_model": "Kamera Adı",
				"camera_lens_model": "Lens adı",
				"camera_mm": "Odak uzaklığı",
				"camera_mm_35": "Genişlik (35mm)",
				"camera_f": "açıklık",
				"camera_s": "Enstantane hızı",
				"camera_iso": "ISO hassasiyeti",
				"gps_lat": "Enlem",
				"gps_long": "Boylam"
			}
		},
		"_imageFrameEditor": {
			"title": "Düzenleme kareleri",
			"tip": "Görselleri, meta verileri içeren çerçeveler ve etiketler ekleyerek süsleyebilirsiniz.",
			"header": "Başlık",
			"footer": "Alt bilgi",
			"borderThickness": "jantın genişliği",
			"labelThickness": "Etiket genişliği",
			"labelScale": "Etiket ölçeği",
			"centered": "Merkezlenmiş",
			"captionMain": "Altyazı (büyük)",
			"captionSub": "Altyazı (küçük)",
			"availableVariables": "Mevcut değişkenler",
			"withQrCode": "2 boyutlu kod",
			"backgroundColor": "Arka Plan Rengi ",
			"textColor": "Metin Rengi ",
			"font": "Yazı tipi",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif",
			"quitWithoutSaveConfirm": "Kaydedilmemiş değişiklikleri silmek ister misin?",
			"failedToLoadImage": "Görüntü yükleme başarısız oldu "
		},
		"_compression": {
			"_quality": {
				"high": "Yüksek Kalite ",
				"medium": "Orta Kalite",
				"low": "Düşük Kalite "
			},
			"_size": {
				"large": "Büyük Boyut",
				"medium": "Orta Boyut",
				"small": "Küçük Boyut"
			}
		},
		"_chat": {
			"messages": "Mesaj"
		},
		"_settings": {
			"showPageTabBarBottom": "Sayfa sekme çubuğunu aşağıda göster",
			"emojiPaletteBanner": "Emoji seçiciye kalıcı olarak bir palet olarak görüntülenecek ön ayarları kaydedebilir veya seçicinin nasıl görüntüleneceğini özelleştirebilirsiniz.",
			"enableAnimatedImages": "Hareketli görüntüleri etkinleştirin",
			"settingsPersistence_title": "Ayarların kalıcılığı",
			"settingsPersistence_description1": "Ayarların kalıcı olarak saklanmasını etkinleştirmek, yapılandırma bilgilerinin kaybolmasını önler.",
			"settingsPersistence_description2": "Ortamınıza bağlı olarak bu özelliği etkinleştirmek mümkün olmayabilir."
		},
		"_preferencesProfile": {
			"shareSameProfileBetweenDevicesIsNotRecommended": "Aynı profili birden fazla cihazda kullanmak önerilmez.",
			"useSyncBetweenDevicesOptionIfYouWantToSyncSetting": "Birden fazla cihazda senkronize etmek istediğiniz ayarlarınız varsa, lütfen her bir ayar için \"Birden fazla cihazda senkronize et\" seçeneğini etkinleştirin."
		},
		"_preferencesBackup": {
			"forceBackup": "Ayarların zorunlu yedeklenmesi"
		},
		"_serverSettings": {
			"entrancePageStyle": "Giriş sayfası stili",
			"showTimelineForVisitor": "Panoyu göster",
			"showActivitiesForVisitor": "Aktiviteleri göster"
		},
		"_role": {
			"_options": {
				"maxFileSize_caption": "Önceki aşamada ters proxy veya CDN gibi başka yapılandırma ayarları da olabilir.",
				"canSearchUsers": "Kullanıcı arama",
				"scheduledNoteLimit": "Aynı anda oluşturulabilecek planlanmış gönderi sayısı"
			}
		},
		"_time": {
			"month": "Ay"
		},
		"_auth": {
			"alreadyAuthorized": "Bu uygulamaya zaten erişim izinleri verilmiş durumda."
		},
		"_widgetOptions": {
			"showHeader": "Başlığı göster",
			"transparent": "Arka planı şeffaf yapın",
			"height": "Yükseklik",
			"_button": {
				"colored": "Renkli"
			},
			"_clock": {
				"size": "Boyut",
				"thickness": "İğne kalınlığı",
				"thicknessThin": "İnce",
				"thicknessMedium": "Normal",
				"thicknessThick": "Kalın",
				"graduations": "Kadran ölçeği",
				"graduationDots": "Nokta",
				"graduationArabic": "Arap rakamları",
				"fadeGraduations": "ölçeği soluklaştır",
				"sAnimation": "İkinci el animasyon",
				"sAnimationElastic": "Gerçek",
				"sAnimationEaseOut": "Düz",
				"twentyFour": "24 saat ekran",
				"labelTime": "Zaman",
				"labelTz": "Zaman Dilimi",
				"labelTimeAndTz": "Zaman ve Saat Dilimi",
				"timezone": "Zaman Dilimi ",
				"showMs": "Milisaniye cinsinden göster",
				"showLabel": "Etiketi Göster"
			},
			"_jobQueue": {
				"sound": "Sesleri Çal"
			},
			"_rss": {
				"url": "RSS beslemesi URL'si",
				"refreshIntervalSec": "Güncelleme aralığı (saniye)",
				"maxEntries": "Görüntülenecek maksimum öğe sayısı"
			},
			"_rssTicker": {
				"shuffle": "Görüntüleme sırasını karıştır",
				"duration": "Kaydırma yazısı hızı (saniye)",
				"reverse": "Geriye doğru kaydır"
			},
			"_birthdayFollowings": {
				"period": "Süre"
			}
		},
		"_postForm": {
			"showHowToUse": "Form açıklamasını göster",
			"_howToUse": {
				"content_title": "Metin",
				"content_description": "Yayınlamak istediğiniz içeriği girin.",
				"toolbar_title": "Araç Çubuğu",
				"toolbar_description": "Dosya ve anket ekleyebilir, açıklamalar ve etiketler ekleyebilir, emoji ve bahsetme mesajları ekleyebilirsiniz.",
				"account_title": "Hesap Menüsü",
				"account_description": "Paylaşım yaptığınız hesabı değiştirebilir ve hesabınıza kaydedilmiş taslak ve planlanmış paylaşımların listesini görüntüleyebilirsiniz.",
				"visibility_title": "Görünürlük",
				"visibility_description": "Notlarınıza kimlerin erişebileceğinin kapsamını belirleyebilirsiniz.",
				"menu_title": "Menü",
				"menu_description": "Taslak olarak kaydetme, gönderi planlama ve tepki ayarlama gibi diğer işlemleri de gerçekleştirebilirsiniz.",
				"submit_title": "Gönder düğmesi",
				"submit_description": "Bir not paylaşacağım. Ctrl + Enter / Cmd + Enter tuşlarını kullanarak da paylaşım yapabilirsiniz."
			}
		},
		"_notification": {
			"scheduledNotePostFailed": "Rezervasyon defterine gönderilemedi",
			"_types": {
				"scheduledNotePostFailed": "Planlanan gönderi başarısız oldu"
			}
		},
		"_deck": {
			"showHowToUse": "Kullanıcı arayüzü açıklamasını görüntüle",
			"_howToUse": {
				"addColumn_title": "Sütun ekle",
				"addColumn_description": "Sütun türlerini seçip ekleyebilirsiniz.",
				"settings_title": "Arayüz Yapılandırması",
				"settings_description": "Sekme kullanıcı arayüzünü ayrıntılı olarak yapılandırabilirsiniz.",
				"switchProfile_title": "Profili Değiştir",
				"switchProfile_description": "Kullanıcı arayüzü düzenlerini profil olarak kaydedebilir ve istediğiniz zaman bunlar arasında geçiş yapabilirsiniz."
			},
			"_columns": {
				"clip": "Klip"
			}
		},
		"_moderationLogTypes": {
			"clearQueue": "Kuyruğu temizle",
			"promoteQueue": "Sıraya alınmış işi yeniden deneyin."
		},
		"_customEmojisManager": {
			"_gridCommon": {
				"searchLimit": "Sonuç sayısı"
			},
			"_local": {
				"_list": {
					"confirmChangeView": "Görüntüleme şeklini değiştirmek ister misn?",
					"confirmResetDescription": "Şimdiye kadar yapılan tüm değişiklikler geri alınacaktır."
				}
			}
		},
		"_watermarkEditor": {
			"preserveBoundingRect": "Döndürme sırasında dışarı çıkmayacak şekilde ayarlayın.",
			"qr": "2 boyutlu kod",
			"margin": "Kenar",
			"leaveBlankToAccountUrl": "Boş bırakılması durumunda hesap URL'si görüntülenecektir.",
			"failedToLoadImage": "Görüntü yükleme başarısız oldu "
		},
		"_imageEffector": {
			"failedToLoadImage": "Görüntü yükleme başarısız oldu ",
			"_fxs": {
				"blur": "Bulanıklık",
				"pixelate": "Mozaik",
				"fill": "Doldur"
			},
			"_fxProps": {
				"angle": "Açı",
				"scale": "Boyut",
				"size": "Boyut",
				"radius": "Yarıçap",
				"samples": "Örnek sayısı",
				"offset": "Pozisyon",
				"color": "Renk",
				"opacity": "Opaklık",
				"normalize": "Normalize",
				"amount": "Miktar",
				"lightness": "Hafiflet",
				"contrast": "Kontrast",
				"hue": "Hue",
				"brightness": "Parlaklık",
				"saturation": "Doygunluk",
				"max": "Maksimum",
				"min": "Minimum",
				"direction": "Yön",
				"phase": "Aşama",
				"frequency": "Sıklık",
				"strength": "Güç",
				"glitchChannelShift": "Kanal değişimi",
				"seed": "Tohum değeri",
				"redComponent": "Kırmızı bileşen",
				"greenComponent": "Yeşil bileşen",
				"blueComponent": "Mavi bileşen",
				"threshold": "Eşik",
				"centerX": "Merkez X",
				"centerY": "Merkez Y",
				"density": "Yoğunluk",
				"zoomLinesOutlineThickness": "çizgi gölge kalınlığı",
				"zoomLinesMaskSize": "Merkez çapı",
				"circle": "Dairesel"
			}
		},
		"_drafts": {
			"schedule": "Planlanmış Gönderi",
			"listScheduledNotes": "Planlanmış gönderilerin listesi",
			"cancelSchedule": "Rezervasyonu iptal et"
		},
		"qr": "2 boyutlu kod",
		"_qr": {
			"showTabTitle": "Ekran",
			"readTabTitle": "Okumak",
			"shareTitle": "{name}{acct}",
			"shareText": "Beni Fediverse'te takip edin!",
			"chooseCamera": "Kamera Seç",
			"cannotToggleFlash": "Işık seçeneği mevcut değil.",
			"turnOnFlash": "Işığı açın",
			"turnOffFlash": "Işığı kapatın",
			"startQr": "Özgeçmiş Kodu Okuyucu",
			"stopQr": "Kod okuyucuyu durdurun",
			"noQrCodeFound": "QR kodu bulunamadı",
			"scanFile": "Cihazdaki görüntüyü tarayın",
			"raw": "Metin",
			"mfm": "MFM"
		}
	},
	"uz-UZ": {
		"_imageEditing": {
			"_vars": {
				"filename": "Fayl nomi"
			}
		},
		"_imageFrameEditor": {
			"header": "Sarlavha",
			"font": "Shrift",
			"fontSerif": "Serif",
			"fontSansSerif": "Sans Serif"
		},
		"_widgetOptions": {
			"height": "balandligi",
			"_button": {
				"colored": "rangli"
			},
			"_birthdayFollowings": {
				"period": "Davomiylik"
			}
		},
		"_postForm": {
			"_howToUse": {
				"visibility_title": "Ko'rinishi",
				"menu_title": "Menyu"
			}
		},
		"_deck": {
			"_columns": {
				"clip": "Klip"
			}
		},
		"_watermarkEditor": {
			"text": "Matn",
			"type": "turi",
			"image": "Rasmlar",
			"advanced": "Murakkab"
		},
		"_imageEffector": {
			"_fxProps": {
				"color": "Rang",
				"lightness": "Yoritish"
			}
		},
		"_qr": {
			"showTabTitle": "Displey",
			"raw": "Matn"
		}
	}
};
