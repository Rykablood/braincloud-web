import { createPost } from "@/api/createPost";
import { Control, RichTextEditor } from "@/components/ui/rich-text-editor";
import { toaster } from "@/components/ui/toaster";
import type { ICreatePost } from "@/types/createPost.interface";
import {
  Box,
  Button,
  FileUpload,
  Heading,
  Icon,
  Input,
  TagsInput,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import type { AxiosError } from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { LuUpload } from "react-icons/lu";
import { useFileUpload } from "./hooks/useFileUpload";

export default function CreatePost() {
  const debounceTimerRef = useRef<any | null>(null);
  const [charCount, setCharCount] = useState(0);

  const { fileIds, handleFileChange, getFileCount } = useFileUpload();

  const { register, handleSubmit, formState, control, setValue, trigger } =
    useForm<ICreatePost>({
      mode: "onChange",
      defaultValues: { title: "", text: "", tags: [] },
    });

  const titleError = formState.errors["title"]?.message;

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["create-post"],
    mutationFn: async (postData: ICreatePost) => createPost(postData),
    onError: (error: AxiosError) => {
      toaster.create({
        title: "Ошибка создания поста!",
        description: `${error.status} ${error.message}`,
        closable: true,
        type: "error",
      });
    },
    onSuccess: () => {
      toaster.create({
        title: "Пост создан!",
        type: "success",
        closable: true,
      });
      toaster.create({
        title: "Пост на рассмотрении",
        description:
          "Пост будет доступен всем как только он пройдёт модерацию!",
        duration: 10000,
        type: "info",
        closable: true,
      });
      queryClient.invalidateQueries({ queryKey: ["profile-post"] });
    },
  });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: { openOnClick: false },
        heading: { levels: [1, 2, 3] },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Начни писать текст поста..." }),
    ],
    immediatelyRender: false,

    onUpdate: useCallback(
      ({ editor }) => {
        const html = editor.getHTML();
        setCharCount(editor.getText().length);

        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = setTimeout(() => {
          setValue("text", html, { shouldValidate: false, shouldDirty: true });
        }, 400);
      },
      [setValue],
    ),

    content: "",
  });

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      editor?.destroy();
    };
  }, [editor]);

  // Загрузка начального значения (если редактирование)
  useEffect(() => {
    if (editor && formState.defaultValues?.text) {
      editor.commands.setContent(formState.defaultValues.text);
      setCharCount(editor.getText().length);
    }
  }, [editor, formState.defaultValues?.text]);

  const onSubmit: SubmitHandler<ICreatePost> = async (data) => {
    // Сбрасываем debounce, чтобы гарантированно сохранить актуальный текст
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    const finalText = editor?.getHTML() || "";
    setValue("text", finalText, { shouldValidate: true });

    // Ждём завершения асинхронной валидации
    const isValid = await trigger(["title", "text"]);
    if (!isValid) return;

    mutate({
      title: data.title,
      text: finalText,
      tags: data.tags,
      fileIds,
    });
  };

  return (
    <VStack
      alignItems={"start"}
      animation="fade-in 500ms ease-out"
      w="100%"
      as="form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Box
        w={"100%"}
        p={4}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        _hover={{
          shadow: "md",
          borderColor: { base: "gray.300", _dark: "gray.800" },
        }}
        transition="all 0.2s"
        backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
      >
        <Heading size="md" mb={4}>
          Заголовок
        </Heading>
        {titleError && (
          <Text textAlign="left" w="100%" fontSize="12px" color="red.500">
            {titleError}
          </Text>
        )}
        <Input
          marginBottom={"30px"}
          placeholder="Заголовок поста..."
          variant={"subtle"}
          {...register("title", {
            required: "Заголовок обязателен",
            minLength: { value: 4, message: "Минимум 4 символа" },
            maxLength: { value: 127, message: "Максимум 127 символов" },
            pattern: {
              value:
                /^[A-Za-zА-Яа-яЁё0-9\s+=\-?,.:«»|/\\!$%^&~!"'_)(<>]{4,127}$/,
              message:
                "Разрешены буквы (рус/англ), цифры и символы: +=-?,.|/\\!$%^&~!\"'_)(<>",
            },
          })}
        />

        <Heading size="md" mb={4}>
          Текст
        </Heading>

        <RichTextEditor.Root
          editor={editor}
          borderWidth="1px"
          borderRadius="md"
          backgroundColor={{ base: "white", _dark: "gray.900" }}
        >
          <RichTextEditor.Toolbar>
            <RichTextEditor.ControlGroup>
              <Control.Bold />
              <Control.Italic />
              <Control.Underline />
              <Control.Strikethrough />
              <Control.Code />
            </RichTextEditor.ControlGroup>
            <RichTextEditor.ControlGroup>
              <Control.H1 />
              <Control.H2 />
              <Control.H3 />
            </RichTextEditor.ControlGroup>
            <RichTextEditor.ControlGroup>
              <Control.BulletList />
              <Control.OrderedList />
              <Control.Blockquote />
            </RichTextEditor.ControlGroup>
            <RichTextEditor.ControlGroup>
              <Control.AlignLeft />
              <Control.AlignCenter />
              <Control.AlignRight />
            </RichTextEditor.ControlGroup>
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>

        <Text fontSize="11px" color="gray.500" mt={1}>
          Минимум 10 символов. Текущая длина: {charCount}
        </Text>

        <Controller
          name="tags"
          control={control}
          defaultValue={[]}
          render={({ field }) => (
            <TagsInput.Root
              value={field.value || []}
              onValueChange={(e) => field.onChange(e.value)}
              variant="subtle"
              mb={6}
              mt={4}
            >
              <TagsInput.Label>Теги</TagsInput.Label>
              <TagsInput.Control>
                <TagsInput.Items />
                <TagsInput.Input placeholder="Добавьте тег..." />
              </TagsInput.Control>
            </TagsInput.Root>
          )}
        />

        <FileUpload.Root
          alignItems="stretch"
          maxFiles={10}
          onFileChange={handleFileChange}
          mt={4}
        >
          <FileUpload.HiddenInput />
          <FileUpload.Dropzone>
            <Icon size="md" color="fg.muted">
              <LuUpload />
            </Icon>
            <FileUpload.DropzoneContent>
              <Box color="fg.muted">Материалы вашего поста</Box>
              <Box fontSize="sm" color="fg.subtle">
                Перетащите файлы сюда или нажмите для выбора
              </Box>
            </FileUpload.DropzoneContent>
          </FileUpload.Dropzone>
          <FileUpload.List clearable />
        </FileUpload.Root>

        <Box
          mt={6}
          mb={6}
          p={4}
          bg="gray.100"
          _dark={{ bg: "gray.700" }}
          borderRadius="md"
          w="100%"
        >
          <Text fontWeight="bold">Статус загрузки:</Text>
          <Text>Количество файлов: {getFileCount()}</Text>
        </Box>

        <Button
          variant={"subtle"}
          type="submit"
          loading={isPending}
          disabled={isPending || charCount < 10}
        >
          Создать пост
        </Button>
      </Box>
    </VStack>
  );
}
