import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Group",
					"value": "Create Group",
					"action": "Create Group",
					"description": "Creates a group within the specified identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.CreateGroup"
						}
					}
				},
				{
					"name": "Create Group Membership",
					"value": "Create Group Membership",
					"action": "Create Group Membership",
					"description": "Creates a relationship between a member and a group. The following identifiers must be specified: <code>GroupId</code>, <code>IdentityStoreId</code>, and <code>MemberId</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership"
						}
					}
				},
				{
					"name": "Create User",
					"value": "Create User",
					"action": "Create User",
					"description": "Creates a user within the specified identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.CreateUser"
						}
					}
				},
				{
					"name": "Delete Group",
					"value": "Delete Group",
					"action": "Delete Group",
					"description": "Delete a group within an identity store given <code>GroupId</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.DeleteGroup"
						}
					}
				},
				{
					"name": "Delete Group Membership",
					"value": "Delete Group Membership",
					"action": "Delete Group Membership",
					"description": "Delete a membership within a group given <code>MembershipId</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership"
						}
					}
				},
				{
					"name": "Delete User",
					"value": "Delete User",
					"action": "Delete User",
					"description": "Deletes a user within an identity store given <code>UserId</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.DeleteUser"
						}
					}
				},
				{
					"name": "Describe Group",
					"value": "Describe Group",
					"action": "Describe Group",
					"description": "Retrieves the group metadata and attributes from <code>GroupId</code> in an identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.DescribeGroup"
						}
					}
				},
				{
					"name": "Describe Group Membership",
					"value": "Describe Group Membership",
					"action": "Describe Group Membership",
					"description": "Retrieves membership metadata and attributes from <code>MembershipId</code> in an identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership"
						}
					}
				},
				{
					"name": "Describe User",
					"value": "Describe User",
					"action": "Describe User",
					"description": "Retrieves the user metadata and attributes from the <code>UserId</code> in an identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.DescribeUser"
						}
					}
				},
				{
					"name": "Get Group ID",
					"value": "Get Group ID",
					"action": "Get Group ID",
					"description": "Retrieves <code>GroupId</code> in an identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.GetGroupId"
						}
					}
				},
				{
					"name": "Get Group Membership ID",
					"value": "Get Group Membership ID",
					"action": "Get Group Membership ID",
					"description": "Retrieves the <code>MembershipId</code> in an identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId"
						}
					}
				},
				{
					"name": "Get User ID",
					"value": "Get User ID",
					"action": "Get User ID",
					"description": "Retrieves the <code>UserId</code> in an identity store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.GetUserId"
						}
					}
				},
				{
					"name": "Is Member In Groups",
					"value": "Is Member In Groups",
					"action": "Is Member In Groups",
					"description": "Checks the user's membership in all requested groups and returns if the member exists in all queried groups.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups"
						}
					}
				},
				{
					"name": "List Group Memberships",
					"value": "List Group Memberships",
					"action": "List Group Memberships",
					"description": "For the specified group in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships"
						}
					}
				},
				{
					"name": "List Group Memberships For Member",
					"value": "List Group Memberships For Member",
					"action": "List Group Memberships For Member",
					"description": "For the specified member in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember"
						}
					}
				},
				{
					"name": "List Groups",
					"value": "List Groups",
					"action": "List Groups",
					"description": "Lists all groups in the identity store. Returns a paginated list of complete <code>Group</code> objects. Filtering for a <code>Group</code> by the <code>DisplayName</code> attribute is deprecated. Instead, use the <code>GetGroupId</code> API action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.ListGroups"
						}
					}
				},
				{
					"name": "List Users",
					"value": "List Users",
					"action": "List Users",
					"description": "Lists all users in the identity store. Returns a paginated list of complete <code>User</code> objects. Filtering for a <code>User</code> by the <code>UserName</code> attribute is deprecated. Instead, use the <code>GetUserId</code> API action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.ListUsers"
						}
					}
				},
				{
					"name": "Update Group",
					"value": "Update Group",
					"action": "Update Group",
					"description": "For the specified group in the specified identity store, updates the group metadata and attributes.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.UpdateGroup"
						}
					}
				},
				{
					"name": "Update User",
					"value": "Update User",
					"action": "Update User",
					"description": "For the specified user in the specified identity store, updates the user metadata and attributes.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWSIdentityStore.UpdateUser"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.CreateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.CreateGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Create Group",
					"value": "AWSIdentityStore.CreateGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "DisplayName",
			"type": "string",
			"default": "",
			"description": "A string containing the name of the group. This value is commonly displayed when the group is referenced. \"Administrator\" and \"AWSAdministrators\" are reserved names and can't be used for users or groups.",
			"routing": {
				"send": {
					"property": "DisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A string containing the description of the group.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.CreateGroupMembership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group Membership"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.CreateGroupMembership",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Create Group Membership",
					"value": "AWSIdentityStore.CreateGroupMembership"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for a group in the identity store.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member ID",
			"name": "MemberId",
			"type": "json",
			"default": "{}",
			"description": "An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.",
			"routing": {
				"send": {
					"property": "MemberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group Membership"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group Membership"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.CreateUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.CreateUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Create User",
					"value": "AWSIdentityStore.CreateUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "UserName",
			"type": "string",
			"default": "",
			"description": "A unique string used to identify the user. The length limit is 128 characters. This value can consist of letters, accented characters, symbols, numbers, and punctuation. This value is specified at the time the user is created and stored as an attribute of the user object in the identity store. \"Administrator\" and \"AWSAdministrators\" are reserved names and can't be used for users or groups.",
			"routing": {
				"send": {
					"property": "UserName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "json",
			"default": "{\n  \"FamilyName\": {},\n  \"GivenName\": {},\n  \"MiddleName\": {},\n  \"HonorificPrefix\": {},\n  \"HonorificSuffix\": {}\n}",
			"description": "An object containing the name of the user.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "DisplayName",
			"type": "string",
			"default": "",
			"description": "A string containing the name of the user. This value is typically formatted for display when the user is referenced. For example, \"John Doe.\" ",
			"routing": {
				"send": {
					"property": "DisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Nick Name",
			"name": "NickName",
			"type": "string",
			"default": "",
			"description": "A string containing an alternate name for the user.",
			"routing": {
				"send": {
					"property": "NickName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Profile URL",
			"name": "ProfileUrl",
			"type": "string",
			"default": "",
			"description": "A string containing a URL that might be associated with the user.",
			"routing": {
				"send": {
					"property": "ProfileUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Emails",
			"name": "Emails",
			"type": "json",
			"default": "[\n  {\n    \"Type\": {},\n    \"Primary\": {}\n  }\n]",
			"description": "A list of <code>Email</code> objects containing email addresses associated with the user.",
			"routing": {
				"send": {
					"property": "Emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Addresses",
			"name": "Addresses",
			"type": "json",
			"default": "[\n  {\n    \"Locality\": {},\n    \"Region\": {},\n    \"PostalCode\": {},\n    \"Country\": {},\n    \"Formatted\": {},\n    \"Type\": {},\n    \"Primary\": {}\n  }\n]",
			"description": "A list of <code>Address</code> objects containing addresses associated with the user.",
			"routing": {
				"send": {
					"property": "Addresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Phone Numbers",
			"name": "PhoneNumbers",
			"type": "json",
			"default": "[\n  {\n    \"Type\": {},\n    \"Primary\": {}\n  }\n]",
			"description": "A list of <code>PhoneNumber</code> objects containing phone numbers associated with the user.",
			"routing": {
				"send": {
					"property": "PhoneNumbers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "User Type",
			"name": "UserType",
			"type": "string",
			"default": "",
			"description": "A string indicating the type of user. Possible values are left unspecified. The value can vary based on your specific use case.",
			"routing": {
				"send": {
					"property": "UserType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "Title",
			"type": "string",
			"default": "",
			"description": "A string containing the title of the user. Possible values are left unspecified. The value can vary based on your specific use case.",
			"routing": {
				"send": {
					"property": "Title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "PreferredLanguage",
			"type": "string",
			"default": "",
			"description": "A string containing the preferred language of the user. For example, \"American English\" or \"en-us.\"",
			"routing": {
				"send": {
					"property": "PreferredLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "Locale",
			"type": "string",
			"default": "",
			"description": "A string containing the geographical region or location of the user.",
			"routing": {
				"send": {
					"property": "Locale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Timezone",
			"name": "Timezone",
			"type": "string",
			"default": "",
			"description": "A string containing the time zone of the user.",
			"routing": {
				"send": {
					"property": "Timezone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.DeleteGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.DeleteGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Delete Group",
					"value": "AWSIdentityStore.DeleteGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for a group in the identity store.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group Membership"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.DeleteGroupMembership",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Delete Group Membership",
					"value": "AWSIdentityStore.DeleteGroupMembership"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Membership ID",
			"name": "MembershipId",
			"type": "string",
			"default": "",
			"description": "The identifier for a <code>GroupMembership</code> in an identity store.",
			"routing": {
				"send": {
					"property": "MembershipId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group Membership"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group Membership"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.DeleteUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.DeleteUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Delete User",
					"value": "AWSIdentityStore.DeleteUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier for a user in the identity store.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.DescribeGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.DescribeGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Describe Group",
					"value": "AWSIdentityStore.DescribeGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for a group in the identity store.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group Membership"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.DescribeGroupMembership",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Describe Group Membership",
					"value": "AWSIdentityStore.DescribeGroupMembership"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group Membership"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Membership ID",
			"name": "MembershipId",
			"type": "string",
			"default": "",
			"description": "The identifier for a <code>GroupMembership</code> in an identity store.",
			"routing": {
				"send": {
					"property": "MembershipId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group Membership"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group Membership"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.DescribeUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.DescribeUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Describe User",
					"value": "AWSIdentityStore.DescribeUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier for a user in the identity store.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.GetGroupId",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group ID"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.GetGroupId",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Get Group ID",
					"value": "AWSIdentityStore.GetGroupId"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alternate Identifier",
			"name": "AlternateIdentifier",
			"type": "json",
			"default": "{\n  \"ExternalId\": {\n    \"Issuer\": {},\n    \"Id\": {}\n  },\n  \"UniqueAttribute\": {}\n}",
			"description": "A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid path is <code>displayName</code>.",
			"routing": {
				"send": {
					"property": "AlternateIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group ID"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group ID"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group Membership ID"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.GetGroupMembershipId",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Get Group Membership ID",
					"value": "AWSIdentityStore.GetGroupMembershipId"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group Membership ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group Membership ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for a group in the identity store.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group Membership ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member ID",
			"name": "MemberId",
			"type": "json",
			"default": "{}",
			"description": "An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.",
			"routing": {
				"send": {
					"property": "MemberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group Membership ID"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Group Membership ID"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.GetUserId",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User ID"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.GetUserId",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Get User ID",
					"value": "AWSIdentityStore.GetUserId"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alternate Identifier",
			"name": "AlternateIdentifier",
			"type": "json",
			"default": "{\n  \"ExternalId\": {\n    \"Issuer\": {},\n    \"Id\": {}\n  },\n  \"UniqueAttribute\": {}\n}",
			"description": "A unique identifier for a user or group that is not the primary identifier. This value can be an identifier from an external identity provider (IdP) that is associated with the user, the group, or a unique attribute. For the unique attribute, the only valid paths are <code>userName</code> and <code>emails.value</code>.",
			"routing": {
				"send": {
					"property": "AlternateIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User ID"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get User ID"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.IsMemberInGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Member In Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.IsMemberInGroups",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Is Member In Groups",
					"value": "AWSIdentityStore.IsMemberInGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Member In Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Member In Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member ID",
			"name": "MemberId",
			"type": "json",
			"default": "{}",
			"description": "An object containing the identifier of a group member.",
			"routing": {
				"send": {
					"property": "MemberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Member In Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group Ids",
			"name": "GroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of identifiers for groups in the identity store.",
			"routing": {
				"send": {
					"property": "GroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Member In Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Member In Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.ListGroupMemberships",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.ListGroupMemberships",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store List Group Memberships",
					"value": "AWSIdentityStore.ListGroupMemberships"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for a group in the identity store.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to be returned per request. This parameter is used in all <code>List</code> requests to specify how many results to return in one page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code> and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.ListGroupMembershipsForMember",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store List Group Memberships For Member",
					"value": "AWSIdentityStore.ListGroupMembershipsForMember"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member ID",
			"name": "MemberId",
			"type": "json",
			"default": "{}",
			"description": "An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.",
			"routing": {
				"send": {
					"property": "MemberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token used for the <code>ListUsers</code>, <code>ListGroups</code>, and <code>ListGroupMemberships</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Memberships For Member"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.ListGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.ListGroups",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store List Groups",
					"value": "AWSIdentityStore.ListGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"AttributeValue\": {}\n  }\n]",
			"description": "A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests.Using filters with ListGroups API is deprecated, please use GetGroupId API instead.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.ListUsers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.ListUsers",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store List Users",
					"value": "AWSIdentityStore.ListUsers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store, such as <code>d-1234567890</code>. In this example, <code>d-</code> is a fixed prefix, and <code>1234567890</code> is a randomly generated string that contains numbers and lower case letters. This value is generated at the time that a new identity store is created.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to be returned per request. This parameter is used in the <code>ListUsers</code> and <code>ListGroups</code> requests to specify how many results to return in one page. The length limit is 50 characters.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The pagination token used for the <code>ListUsers</code> and <code>ListGroups</code> API operations. This value is generated by the identity store service. It is returned in the API response if the total results are more than the size of one page. This token is also returned when it is used in the API request to search for the next page.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"AttributeValue\": {}\n  }\n]",
			"description": "A list of <code>Filter</code> objects, which is used in the <code>ListUsers</code> and <code>ListGroups</code> requests. Using filters with ListUsers API is deprecated, please use GetGroupId API instead.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.UpdateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.UpdateGroup",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Update Group",
					"value": "AWSIdentityStore.UpdateGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for a group in the identity store.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Operations",
			"name": "Operations",
			"type": "json",
			"default": "[\n  {\n    \"AttributeValue\": {}\n  }\n]",
			"description": "A list of <code>AttributeOperation</code> objects to apply to the requested group. These operations might add, replace, or remove an attribute.",
			"routing": {
				"send": {
					"property": "Operations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWSIdentityStore.UpdateUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWSIdentityStore.UpdateUser",
			"type": "options",
			"options": [
				{
					"name": "AWS Identity Store Update User",
					"value": "AWSIdentityStore.UpdateUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "IdentityStoreId",
			"type": "string",
			"default": "",
			"description": "The globally unique identifier for the identity store.",
			"routing": {
				"send": {
					"property": "IdentityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier for a user in the identity store.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Operations",
			"name": "Operations",
			"type": "json",
			"default": "[\n  {\n    \"AttributeValue\": {}\n  }\n]",
			"description": "A list of <code>AttributeOperation</code> objects to apply to the requested user. These operations might add, replace, or remove an attribute.",
			"routing": {
				"send": {
					"property": "Operations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
];
