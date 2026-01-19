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
		<Box flexDirection="column" marginTop={1}>
			{children}
		</Box>
	);
}

const InstructionsCard = ({keyPress, description}: InstructionCardProps) => {
	return (
		<Text color="grey" dimColor>
			Press <Text color={'whiteBright'} dimColor>'{keyPress}'</Text> to {description}.
		</Text>
	);
};

Instructions.Text = InstructionsCard;

export default Instructions;
