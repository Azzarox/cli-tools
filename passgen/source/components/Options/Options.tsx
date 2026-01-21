import React, {ReactNode} from 'react';
import {Box, Newline, Text} from 'ink';
import {colors} from '../../theme.js';
import {GenerationMode} from '../../hooks/useMode.js';

export interface IOptions {
	mode: GenerationMode;
}

type OptionsProps = {
	children: ReactNode;
};

interface OptionRowProps {
	label: string;
	children: React.ReactNode;
}

export default function Options({children}: OptionsProps) {
	return (
		<>
			<Box flexDirection="column" alignItems="flex-start">
				{children}
			</Box>
		</>
	);
}

function Row({label, children}: OptionRowProps) {
	return (
		<Box>
			<Box width={14}>
				<Text color={colors.gray}>{label}</Text>
			</Box>
			{children}
		</Box>
	);
}

function Mode({mode}: {mode: GenerationMode}) {
	return (
		<>
			<Box flexDirection="row">
				<Text color={colors.gray}>Mode: </Text>
				<Text color="white" bold>
					{mode}
				</Text>
				<Text color={colors.yellow}> [m]</Text>
			</Box>
			<Newline />
		</>
	);
}

Options.Row = Row;
Options.Mode = Mode;
