import { register } from '@tokens-studio/sd-transforms';
import StyleDictionary from 'style-dictionary';
import { readFile } from 'node:fs/promises';

// Tokens Studio 전용 변환 기능을 Style Dictionary에 등록한다.
register(StyleDictionary);

// 하나의 파일로 저장된 tokens.json을 읽는다.
const tokenData = JSON.parse(
  await readFile('tokens.json', 'utf-8'),
);

const sd = new StyleDictionary({
  // 이번 테스트에서는 core 토큰 세트만 변환한다.
  tokens: tokenData.core,
  preprocessors: ['tokens-studio'],
  platforms: {
    css: {
      transformGroup: 'tokens-studio',
      transforms: ['name/kebab'],
      buildPath: 'build/css/',
      files: [
        {
          destination: 'variables.css',
          format: 'css/variables',
        },
      ],
    },
  },
});

// 기존에 생성된 결과물을 제거한 후 다시 생성한다.
await sd.cleanAllPlatforms();
await sd.buildAllPlatforms();
