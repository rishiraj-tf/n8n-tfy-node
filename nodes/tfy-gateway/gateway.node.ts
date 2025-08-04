import { INodeType, INodeTypeDescription, NodeConnectionType } from 'n8n-workflow';

export class Gateway implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'TrueFoundry Gateway',
		name: 'gateway',
		icon: 'file:nodes/tfy-gateway/truefoundry-logo.png',
		group: ['ai'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Get data from the TrueFoundry Gateway API',
		defaults: {
			name: 'TrueFoundry Gateway',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
		credentials: [
			{
				name: 'gatewayApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://internal.devtest.truefoundry.tech/api/llm',
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Chat Completion',
						value: 'chatCompletion',
					},
					{
						name: 'Model',
						value: 'model',
					},
				],
				default: 'chatCompletion',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['chatCompletion'],
					},
				},
				options: [
					{
						name: 'Create',
						value: 'create',
						description: 'Create a chat completion',
						action: 'Create a chat completion',
						routing: {
							request: {
								method: 'POST',
								url: '/chat/completions',
							},
						},
					},
				],
				default: 'create',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['model'],
					},
				},
				options: [
					{
						name: 'List',
						value: 'list',
						description: 'List available models',
						action: 'List available models',
						routing: {
							request: {
								method: 'GET',
								url: '/models',
							},
						},
					},
				],
				default: 'list',
			},
			{
				displayName: 'Model',
				name: 'model',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['chatCompletion'],
						operation: ['create'],
					},
				},
				default: '',
				required: true,
				description: 'The model to use for the completion',
				routing: {
					request: {
						body: {
							model: '={{ $value }}',
						},
					},
				},
			},
			{
				displayName: 'Messages',
				name: 'messages',
				type: 'fixedCollection',
				displayOptions: {
					show: {
						resource: ['chatCompletion'],
						operation: ['create'],
					},
				},
				default: {},
				required: true,
				description: 'The messages to send to the model',
				typeOptions: {
					multipleValues: true,
				},
				options: [
					{
						name: 'message',
						displayName: 'Message',
						values: [
							{
								displayName: 'Role',
								name: 'role',
								type: 'options',
								options: [
									{
										name: 'System',
										value: 'system',
									},
									{
										name: 'User',
										value: 'user',
									},
									{
										name: 'Assistant',
										value: 'assistant',
									},
								],
								default: 'user',
							},
							{
								displayName: 'Content',
								name: 'content',
								type: 'string',
								default: '',
								typeOptions: {
									rows: 3,
								},
							},
						],
					},
				],
				routing: {
					request: {
						body: {
							messages: '={{ $value.message }}',
						},
					},
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['chatCompletion'],
						operation: ['create'],
					},
				},
				options: [
					{
						displayName: 'Max Tokens',
						name: 'max_tokens',
						type: 'number',
						default: 100,
						description: 'The maximum number of tokens to generate',
						routing: {
							request: {
								body: {
									max_tokens: '={{ $value }}',
								},
							},
						},
					},
					{
						displayName: 'Temperature',
						name: 'temperature',
						type: 'number',
						default: 1,
						typeOptions: {
							minValue: 0,
							maxValue: 2,
						},
						description: 'Controls randomness in the output. Higher values make output more random.',
						routing: {
							request: {
								body: {
									temperature: '={{ $value }}',
								},
							},
						},
					},
					{
						displayName: 'Stream',
						name: 'stream',
						type: 'boolean',
						default: false,
						description: 'Whether to stream back partial progress',
						routing: {
							request: {
								body: {
									stream: '={{ $value }}',
								},
							},
						},
					},
				],
			},
		],
	};
}

// Export the class with both names for compatibility
export { Gateway as gateway };