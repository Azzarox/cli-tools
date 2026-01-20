import clipboard from 'clipboardy';
import {useEffect, useState} from 'react';

export const useClipboard = () => {
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		if (!copied) return;

		const timer = setTimeout(() => setCopied(false), 5000);
		return () => clearTimeout(timer);
	}, [copied]);

	const copy = async (passphrase: string) => {
		try {
			await clipboard.write(passphrase);
			setCopied(true);
		} catch (err) {
			console.error('Failed to copy to clipboard', err);
		}
	};

	return {copy, copied};
};
