import {Box, Text} from 'ink';
import React from 'react';

type InstructionCardProps = {
	keyPress: string;
	description: string;
};

type InstructionsProps = {
	children: React.ReactNode;
};

function Instructions({children}: InstructionsProps) {
	return (
		<Box marginTop={1} flexWrap="wrap" columnGap={2}>
			{children}
		</Box>
	);
}

const InstructionsCard = ({keyPress, description}: InstructionCardProps) => {
	return (
		<Text dimColor>
			<Text color="cyan" bold>
				{keyPress}
			</Text>
			<Text color="gray"> {description}</Text>
		</Text>
	);
};

Instructions.Text = InstructionsCard;

export default Instructions;
