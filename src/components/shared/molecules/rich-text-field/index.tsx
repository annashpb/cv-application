import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import LinkIcon from '@mui/icons-material/Link';
import FormHelperText from '@mui/material/FormHelperText';
import ToggleButton from '@mui/material/ToggleButton';
import Typography from '@mui/material/Typography';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { type ReactNode, useEffect, useId } from 'react';
import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';

import { normalizeEditorHtml } from './helpers';
import { EditorBox, Toolbar } from './rich-text-field.styles';

type RichTextFieldProps<T extends FieldValues> = {
	name: Path<T>;
	control: Control<T>;
	label: string;
	helperText?: string;
};

type ToolbarButtonProps = {
	label: string;
	pressed: boolean;
	onClick: () => void;
	children: ReactNode;
};

function ToolbarButton({ label, pressed, onClick, children }: Readonly<ToolbarButtonProps>) {
	return (
		<ToggleButton
			size="small"
			value={label}
			aria-label={label}
			aria-pressed={pressed}
			selected={pressed}
			onClick={onClick}
			onMouseDown={(event) => event.preventDefault()}
		>
			{children}
		</ToggleButton>
	);
}

export function RichTextField<T extends FieldValues>({
	name,
	control,
	label,
	helperText,
}: Readonly<RichTextFieldProps<T>>) {
	const id = useId();
	const labelId = `${id}-label`;
	const helperId = `${id}-helper`;
	const { field } = useController({ name, control });
	const value: string = field.value ?? '';

	const editor = useEditor({
		extensions: [
			StarterKit.configure({
				link: { openOnClick: false, autolink: true },
				heading: false,
				blockquote: false,
				code: false,
				codeBlock: false,
				strike: false,
				underline: false,
				horizontalRule: false,
				dropcursor: false,
				gapcursor: false,
				listKeymap: false,
				trailingNode: false,
			}),
		],
		content: value,
		editorProps: {
			attributes: {
				role: 'textbox',
				'aria-multiline': 'true',
				'aria-labelledby': labelId,
				...(helperText ? { 'aria-describedby': helperId } : {}),
			},
		},
		onUpdate: ({ editor: current }) => field.onChange(normalizeEditorHtml(current.getHTML())),
		onBlur: () => field.onBlur(),
	});

	useEffect(() => {
		if (!editor || normalizeEditorHtml(editor.getHTML()) === value) return;
		editor.commands.setContent(value, { emitUpdate: false });
	}, [editor, value]);

	const active = useEditorState({
		editor,
		selector: ({ editor: current }) => ({
			bold: current?.isActive('bold') ?? false,
			italic: current?.isActive('italic') ?? false,
			bulletList: current?.isActive('bulletList') ?? false,
			orderedList: current?.isActive('orderedList') ?? false,
			link: current?.isActive('link') ?? false,
		}),
	});

	const handleLink = () => {
		if (!editor) return;
		const previous = (editor.getAttributes('link').href as string | undefined) ?? '';
		const url = window.prompt('Link URL', previous);
		if (url === null) return;
		const chain = editor.chain().focus().extendMarkRange('link');
		if (url.trim() === '') {
			chain.unsetLink().run();
			return;
		}
		chain.setLink({ href: url.trim() }).run();
	};

	return (
		<div role="group" aria-labelledby={labelId}>
			<Typography id={labelId} variant="body2" color="text.secondary" gutterBottom>
				{label}
			</Typography>
			<Toolbar role="toolbar" aria-label={`${label} formatting`}>
				<ToolbarButton
					label="Bold"
					pressed={active?.bold ?? false}
					onClick={() => editor?.chain().focus().toggleBold().run()}
				>
					<FormatBoldIcon fontSize="small" />
				</ToolbarButton>
				<ToolbarButton
					label="Italic"
					pressed={active?.italic ?? false}
					onClick={() => editor?.chain().focus().toggleItalic().run()}
				>
					<FormatItalicIcon fontSize="small" />
				</ToolbarButton>
				<ToolbarButton
					label="Bulleted list"
					pressed={active?.bulletList ?? false}
					onClick={() => editor?.chain().focus().toggleBulletList().run()}
				>
					<FormatListBulletedIcon fontSize="small" />
				</ToolbarButton>
				<ToolbarButton
					label="Numbered list"
					pressed={active?.orderedList ?? false}
					onClick={() => editor?.chain().focus().toggleOrderedList().run()}
				>
					<FormatListNumberedIcon fontSize="small" />
				</ToolbarButton>
				<ToolbarButton label="Link" pressed={active?.link ?? false} onClick={handleLink}>
					<LinkIcon fontSize="small" />
				</ToolbarButton>
			</Toolbar>
			<EditorBox onClick={() => editor?.commands.focus()}>
				<EditorContent editor={editor} />
			</EditorBox>
			{helperText ? <FormHelperText id={helperId}>{helperText}</FormHelperText> : null}
		</div>
	);
}
