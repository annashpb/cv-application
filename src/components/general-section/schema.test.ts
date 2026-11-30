import { describe, expect, it } from 'vitest';

import { generalSchema } from './schema';

describe('generalSchema', () => {
	it('allows an empty linkedin url', async () => {
		await expect(generalSchema.validateAt('linkedinUrl', { linkedinUrl: '' })).resolves.toBe('');
	});
	it('rejects a non-linkedin url', async () => {
		await expect(
			generalSchema.validateAt('linkedinUrl', { linkedinUrl: 'facebook.com/anna' }),
		).rejects.toThrow('Enter a LinkedIn profile URL');
	});
	it('accepts a linkedin url without protocol', async () => {
		await expect(
			generalSchema.validateAt('linkedinUrl', { linkedinUrl: 'linkedin.com/in/anna' }),
		).resolves.toBe('linkedin.com/in/anna');
	});
	it('rejects an invalid email', async () => {
		await expect(generalSchema.validateAt('email', { email: 'nope' })).rejects.toThrow(
			'Enter a valid email address',
		);
	});
	it('requires name, job title and email', async () => {
		await expect(generalSchema.validateAt('name', { name: '' })).rejects.toThrow(
			'Full name is required',
		);
		await expect(generalSchema.validateAt('jobTitle', { jobTitle: '' })).rejects.toThrow(
			'Job title is required',
		);
		await expect(generalSchema.validateAt('email', { email: '' })).rejects.toThrow(
			'Email is required',
		);
	});
	it('validates phone only when present', async () => {
		await expect(generalSchema.validateAt('phone', { phone: '' })).resolves.toBe('');
		await expect(generalSchema.validateAt('phone', { phone: '+1 (555) 123-4567' })).resolves.toBe(
			'+1 (555) 123-4567',
		);
		await expect(generalSchema.validateAt('phone', { phone: 'abc' })).rejects.toThrow(
			'Enter a valid phone number',
		);
	});
});
