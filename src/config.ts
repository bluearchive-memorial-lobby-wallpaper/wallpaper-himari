import {
  assertWallpaperDefinition,
  createDialogueLineResolver,
  defineWallpaper,
} from "ba-memorial-lobby-wallpaper-runtime";

export type VoiceLocale = "ja" | "zh-cn" | "ko";
export type SubtitleLocale = "zh-cn" | "ja" | "ko" | "en";

// ---------------------------------------------------------------------------
// Project identity.
//
// This file is the single source of truth for character-specific content.
// Replace every placeholder value with the actual character data before
// building a wallpaper from this template. See docs/CREATING-A-PROJECT.md.
// ---------------------------------------------------------------------------
export const PROJECT = {
  id: "blue-archive-himari",
  slug: "himari",
  title: "Himari",
  editionLabel: `PUBLIC EDITION · ${__WALLPAPER_VERSION__}`,
} as const;

export const VOICE_LOCALES: readonly VoiceLocale[] = ["zh-cn","ja","ko"];
export const SUBTITLE_LOCALES: readonly SubtitleLocale[] = ["zh-cn","ja","ko","en"];

export const BGM = {
  title: "Daily Routine 247",
  path: `./assets/${PROJECT.slug}/bgm/my-character-bgm.flac`,
} as const;

export interface DialogueLine {
  id: string;
  text: Record<SubtitleLocale, string>;
}

export interface DialogueDefinition {
  index: number;
  motionAnimation: string;
  attachmentAnimation: string;
  duration: number;
  lines: readonly DialogueLine[];
}

// Replace the placeholder model/animation/bone values below with values
// obtained from `npm run inspect:spine` after placing the real model in
// local-assets/original/model/.
export const MODEL = {
  binary: `./assets/${PROJECT.slug}/model/my-character.skel`,
  atlases: {
    "2k": `./assets/${PROJECT.slug}/model/my-character.atlas`,
    "4k": `./assets/${PROJECT.slug}/model-4k/my-character.atlas`,
    "8k": `./assets/${PROJECT.slug}/model-8k/my-character.atlas`,
  },
  spineVersion: "4.2.33",
  introAnimation: "Start_Idle_01",
  idleAnimation: "Idle_01",
  designViewport: {
    width: 2560,
    height: 1600,
    centerX: 0,
    centerY: 900,
  },
  tracks: {
    base: 0,
    motion: 1,
    attachment: 2,
  },
  interaction: {
    eyeBone: "Touch_Eye",
    headControlBone: "Touch_Point",
    headAnchorBone: "Touch_Point_Key",
    lookAnimation: "Look_01_M",
    lookEndMotionAnimation: "LookEnd_01_M",
    lookEndAttachmentAnimation: "LookEnd_01_A",
    patMotionAnimation: "Pat_01_M",
    patAttachmentAnimation: "Pat_01_A",
    patEndMotionAnimation: "PatEnd_01_M",
    patEndAttachmentAnimation: "PatEnd_01_A",
    headRadius: { x: 270, y: 230 },
    bodyFromHead: { x: -70, y: -610, radiusX: 620, radiusY: 900 },
    eyeClamp: { x: 112.5, y: 200 },
    patClamp: 34,
    dragThresholdPixels: 9,
    cooldownSeconds: 0.55,
    dialogueGraceSeconds: 0.75,
  },
} as const;

// Example dialogue placeholders. Replace the ids with the real event ids used
// by the voice files and fill in the localized subtitle text.
export const DIALOGUES: readonly DialogueDefinition[] = [
  {
    "index": 1,
    "motionAnimation": "Talk_01_M",
    "attachmentAnimation": "Talk_01_A",
    "duration": 17.33333396911621,
    "lines": [
      {
        "id": "ch0159_memoriallobby_1_1",
        "text": {
          "zh-cn": "呵呵。感觉如何呢？能给千禧年最棒美少女洗脚的机会……",
          "ja": "ふふっ、どうでしょう？\nミレニアム最高の美少女の足を\n洗う機会なんて…。",
          "ko": "후후. 어떠신가요.\n밀레니엄 최고 미소녀의\n맨발을 씻겨줄 기회라니…",
          "en": "Heehee. So, how does it feel? A rare chance to wash the dainty feet of Millennium's most stunning, delicate beauty."
        }
      },
      {
        "id": "ch0159_memoriallobby_1_2",
        "text": {
          "zh-cn": "可是很难……很难得的……",
          "ja": "なかなかお目にかかれ…\nかかれないはずの…。",
          "ko": "좀처럼 흔치 않은…\n흔치 않은 기회의….",
          "en": "Truly, a once-in-a-lifetime opportunity. It's not every day that..."
        }
      }
    ]
  },
  {
    "index": 2,
    "motionAnimation": "Talk_02_M",
    "attachmentAnimation": "Talk_02_A",
    "duration": 10.500000953674316,
    "lines": [
      {
        "id": "ch0159_memoriallobby_2",
        "text": {
          "zh-cn": "唔……？比想象的还要……总觉得有些奇怪……",
          "ja": "っ…？\n思ったより…\nなんだか変な…",
          "ko": "읏…?\n생각했던 것보다…\n뭔가 이상한 듯한….",
          "en": "Hm...? This feels a lot different than I thought it would..."
        }
      }
    ]
  },
  {
    "index": 3,
    "motionAnimation": "Talk_03_M",
    "attachmentAnimation": "Talk_03_A",
    "duration": 16,
    "lines": [
      {
        "id": "ch0159_memoriallobby_3_1",
        "text": {
          "zh-cn": "有点难以描述……还，还是该说害羞吗……为，为什么……？",
          "ja": "奇妙な…\nは、恥ずかしいというか…\nど、どうして…？",
          "ko": "기묘한 게….\n부, 부끄럽다고 할지….\n어, 어째서…?",
          "en": "It's so strange... It's almost like...I feel bashful? I-I don't understand..."
        }
      },
      {
        "id": "ch0159_memoriallobby_3_2",
        "text": {
          "zh-cn": "会有无法用语言形容的感情！",
          "ja": "げ、言語化が難しい感情が…！",
          "ko": "마, 말로 표현하기\n어려운 감정이…!",
          "en": "These feelings... I can't put them into words!"
        }
      }
    ]
  },
  {
    "index": 4,
    "motionAnimation": "Talk_04_M",
    "attachmentAnimation": "Talk_04_A",
    "duration": 11.333333969116211,
    "lines": [
      {
        "id": "ch0159_memoriallobby_4",
        "text": {
          "zh-cn": "明明老师只是在细心地帮我洗脚而已……我怎么会……？",
          "ja": "ただ、先生が私の足を\n丁寧に洗ってくださっている\nだけだというのに…\nどうして…？",
          "ko": "단순히 선생님이 제 발을\n정성스럽게 씻겨주고\n있을 뿐일 텐데….\n어째서…?",
          "en": "All Sensei is doing is washing my delicate feet with the utmost care in the world... So why...?"
        }
      }
    ]
  },
  {
    "index": 5,
    "motionAnimation": "Talk_05_M",
    "attachmentAnimation": "Talk_05_A",
    "duration": 22.666667938232422,
    "lines": [
      {
        "id": "ch0159_memoriallobby_5_1",
        "text": {
          "zh-cn": "呵，呵呵。嗯，我当然做好了心理准备，您不用在意。请务必，洗到您满意为止……！",
          "ja": "ふ、ふふっ。ええ、\nもちろん覚悟はできて\nおりますので、お気になさらず。\nどうぞ、心ゆくまで…！",
          "ko": "후, 후훗. 네, 물론\n각오는 되어 있으니\n신경 쓰지 마시길.\n부디, 마음가는대로…!",
          "en": "Oh. Haha. Yes, of course. As you can tell, I'm perfectly ready. So no need to worry. Now, go on, to your heart's content...!"
        }
      },
      {
        "id": "ch0159_memoriallobby_5_2",
        "text": {
          "zh-cn": "我已经……做好了，心理准备。",
          "ja": "…覚悟は、できている…\nはず、ですので。",
          "ko": "…각오는, 되어 있을…\n테니, 까요.",
          "en": "Since I have prepared myself and all..."
        }
      }
    ]
  },
  {
    "index": 6,
    "motionAnimation": "Talk_06_M",
    "attachmentAnimation": "Talk_06_A",
    "duration": 12.166666984558105,
    "lines": [
      {
        "id": "ch0159_memoriallobby_6",
        "text": {
          "zh-cn": "嗯，嗯。那，那就……拜托您了……",
          "ja": "え、ええ…で、では…\nよろしくお願いします…。",
          "ko": "네, 네에. 그, 그럼….\n잘 부탁드립니다….",
          "en": "Y-Yes, of course. I... I'll leave it to you..."
        }
      }
    ]
  }
] as const;

export function voicePath(eventId: string, locale: VoiceLocale): string {
  return `./assets/${PROJECT.slug}/audio/${locale}/${eventId.toLowerCase()}.ogg`;
}

export const WALLPAPER_DEFINITION = defineWallpaper({
  schemaVersion: 1,
  id: PROJECT.id,
  model: {
    binary: MODEL.binary,
    atlases: MODEL.atlases,
    spineVersion: MODEL.spineVersion,
    designViewport: MODEL.designViewport,
  },
  animations: {
    intro: MODEL.introAnimation,
    idle: MODEL.idleAnimation,
    tracks: MODEL.tracks,
  },
  interactions: {
    eyeBone: MODEL.interaction.eyeBone,
    headControlBone: MODEL.interaction.headControlBone,
    headAnchorBone: MODEL.interaction.headAnchorBone,
    look: {
      animation: MODEL.interaction.lookAnimation,
      endMotionAnimation: MODEL.interaction.lookEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.lookEndAttachmentAnimation,
    },
    pat: {
      motionAnimation: MODEL.interaction.patMotionAnimation,
      attachmentAnimation: MODEL.interaction.patAttachmentAnimation,
      endMotionAnimation: MODEL.interaction.patEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.patEndAttachmentAnimation,
    },
    headRadius: MODEL.interaction.headRadius,
    bodyFromHead: MODEL.interaction.bodyFromHead,
    eyeClamp: MODEL.interaction.eyeClamp,
    patClamp: MODEL.interaction.patClamp,
    dragThresholdPixels: MODEL.interaction.dragThresholdPixels,
    cooldownSeconds: MODEL.interaction.cooldownSeconds,
    dialogueGraceSeconds: MODEL.interaction.dialogueGraceSeconds,
  },
  dialogues: DIALOGUES.map((dialogue) => ({
    index: dialogue.index,
    motionAnimation: dialogue.motionAnimation,
    attachmentAnimation: dialogue.attachmentAnimation,
    durationSeconds: dialogue.duration,
    lines: dialogue.lines,
  })),
  audio: {
    bgm: BGM,
    voicePath,
    voiceLocales: VOICE_LOCALES,
    subtitleLocales: SUBTITLE_LOCALES,
  },
});

assertWallpaperDefinition(WALLPAPER_DEFINITION);

export const findDialogueLine = createDialogueLineResolver(
  WALLPAPER_DEFINITION.dialogues,
);
