import { createLecture } from "@/api/createLecture";
import { getPostByContent } from "@/api/getPostByContent";
import { Control, RichTextEditor } from "@/components/ui/rich-text-editor";
import { toaster } from "@/components/ui/toaster";
import { useDebounce } from "@/hooks/useDebounce";
import type {
  ICreateLecture,
  IFindPost,
} from "@/types/createLecture.interface";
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
import { IoClose } from "react-icons/io5";
import { LuFileImage, LuUpload } from "react-icons/lu";
import Post from "./components/Post";
import { useFileUpload } from "./hooks/useFileUpload";
import { usePreviewUpload } from "./hooks/usePreviewUpload";

export default function CreateLecture() {
  const { fileIds, handleFileChange, getFileCount } = useFileUpload();

  const { previewUrl, handlePreviewUpload, clearPreview } = usePreviewUpload();

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["create-lecture"],
    mutationFn: async (data: ICreateLecture) => await createLecture(data),
    onError: (error: AxiosError) => {
      toaster.create({
        title: "Ошибка создания лекции!",
        description: `${error.status} ${error.message}`,
        closable: true,
        type: "error",
      });
    },
    onSuccess: () => {
      toaster.create({
        title: "Лекция создана!",
        type: "success",
        closable: true,
      });
      toaster.create({
        title: "Лекция на рассмотрении",
        description:
          "Лекция будет доступен всем как только она пройдёт модерацию!",
        duration: 10000,
        type: "info",
        closable: true,
      });
      queryClient.invalidateQueries({ queryKey: ["profile-lecture"] });
    },
  });

  const { register, handleSubmit, formState, control, setValue, trigger } =
    useForm<ICreateLecture>({
      mode: "onChange",
      defaultValues: {
        title: "",
        text: "",
        tags: [],
      },
    });

  const titleError = formState.errors["title"]?.message;
  const textError = formState.errors["text"]?.message;

  const [textSearchPost, setTextSearchPost] = useState<string>("");

  const debounceTextSearch = useDebounce(textSearchPost);

  const [findsPosts, setFindsPosts] = useState<IFindPost[]>([]);
  const debounceTimerRef = useRef<any | null>(null);

  const [selectedPostIds, setSelectedPostIds] = useState<string[]>([]);

  const onSubmit: SubmitHandler<ICreateLecture> = async (data) => {
    const finalText = editor?.getHTML() || "";

    setValue("text", finalText, { shouldValidate: true, shouldDirty: true });

    const isValid = await trigger(["title", "text"]);
    if (!isValid) return;

    const lectureData: ICreateLecture = {
      title: data.title,
      text: finalText,
      tags: data.tags,
      fileIds,
      postIds: selectedPostIds,
      preview: previewUrl,
    };
    mutate(lectureData);
  };

  const [charCount, setCharCount] = useState(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: { openOnClick: false },
        heading: { levels: [1, 2, 3] },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Начни писать текст лекци..." }),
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

  useEffect(() => {
    if (debounceTextSearch.trim().length > 0) {
      getPostByContent(debounceTextSearch).then((res) => {
        setFindsPosts(res.data);
      });
    } else {
      setFindsPosts([]);
    }
  }, [debounceTextSearch]);

  const togglePostSelection = (id: string) => {
    setSelectedPostIds((prev) =>
      prev.includes(id)
        ? prev.filter((postId) => postId !== id)
        : [...prev, id],
    );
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
          placeholder="Заголовок лекции..."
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

        {textError && (
          <Text color="red.500" fontSize="12px" mt={1}>
            {textError}
          </Text>
        )}

        <Text fontSize="11px" color="gray.500" mt={1} mb={4}>
          Минимум 10 символов. Текущая длина: {charCount}
        </Text>

        <Heading size="md" mb={4}>
          Выберите посты
        </Heading>

        {selectedPostIds.length > 0 && (
          <Text fontSize="sm" color="green.500" mb={2}>
            Выбрано: {selectedPostIds.length}
          </Text>
        )}

        <Box
          mt={6}
          mb={6}
          p={4}
          bg="gray.100"
          _dark={{ bg: "gray.700" }}
          borderRadius="md"
          w="100%"
        >
          <Input
            placeholder="Введите название/заголовок поста"
            variant={{ base: "outline", _dark: "subtle" }}
            onChange={(e) => setTextSearchPost(e.target.value)}
            mb={"10px"}
          />

          <VStack gap={"20px"}>
            {findsPosts.length > 0
              ? findsPosts.map((post) => (
                  <Post
                    key={post.id}
                    post={post}
                    onClick={() => togglePostSelection(post.id)}
                    isSelected={selectedPostIds.includes(post.id)}
                  />
                ))
              : debounceTextSearch.trim().length > 0 && (
                  <Text color="gray.500" textAlign="center">
                    Ничего не найдено
                  </Text>
                )}
          </VStack>
        </Box>
        {/* 🔹 Загрузка превью */}
        <Box w="100%" mt={6} mb={6}>
          <Text fontWeight="medium" mb={2}>
            Превью лекции
          </Text>

          {previewUrl ? (
            <Box position="relative" display="inline-block">
              <Box
                borderRadius="lg"
                overflow="hidden"
                borderWidth="1px"
                borderColor={{ base: "gray.200", _dark: "gray.700" }}
              >
                <img
                  src={previewUrl}
                  alt="Preview"
                  style={{ width: "200px", height: "auto", display: "block" }}
                />
              </Box>
              <Button
                size="xs"
                variant="solid"
                colorScheme="red"
                position="absolute"
                top={2}
                right={2}
                onClick={clearPreview}
              >
                <IoClose />
              </Button>
            </Box>
          ) : (
            <FileUpload.Root
              accept="image/*"
              maxFiles={1}
              onFileChange={handlePreviewUpload}
            >
              <FileUpload.HiddenInput />
              <FileUpload.Trigger asChild>
                <Button variant="subtle" size="sm">
                  <LuFileImage /> Загрузить превью
                </Button>
              </FileUpload.Trigger>
            </FileUpload.Root>
          )}

          <Text fontSize="xs" color="gray.500" mt={2}>
            Рекомендуемый размер: 1280×720, формат: JPG, PNG, WebP
          </Text>
        </Box>

        <Controller
          name="tags"
          control={control}
          defaultValue={["В топ", "braincloud"]}
          render={({ field }) => (
            <TagsInput.Root
              value={field.value || []}
              onValueChange={(e) => field.onChange(e.value)}
              variant="subtle"
              mb={6}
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
        >
          <FileUpload.HiddenInput />
          <FileUpload.Dropzone>
            <Icon size="md" color="fg.muted">
              <LuUpload />
            </Icon>
            <FileUpload.DropzoneContent>
              <Box color="fg.muted">Материалы вашего лекции</Box>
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
          Создать лекцию
        </Button>
      </Box>
    </VStack>
  );
}
