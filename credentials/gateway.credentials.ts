import {
	IAuthenticateGeneric,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class GatewayApi implements ICredentialType {
	name = 'gatewayApi';
	displayName = 'TrueFoundry Gateway API';
	documentationUrl = 'https://docs.truefoundry.com/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Your TrueFoundry Gateway API key',
		},
	];

	authenticate = {
		type: 'generic',
		properties: {
			headers: {
				'Authorization': '=Bearer {{$credentials.apiKey}}',
				'Content-Type': 'application/json',
			},
		},
	} as IAuthenticateGeneric;
}

// Export the class with both names for compatibility
export { GatewayApi as gateway };
