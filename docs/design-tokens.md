# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.

## 네이밍 규칙

Figma `/` → CSS `-` 변환. 예: `color/bg/primary` → `--color-bg-primary`

Primitive(원시값)는 `--primitive-*`, Semantic(별칭)은 카테고리별 (`--surface-*`, `--text-*`, `--icon-*`, `--border-*`) 로 분리됩니다.
Semantic 은 Primitive 를 `var()` 로 참조합니다.

## 색상 — Primitive

### Primary (Melon Green)

| Figma 변수명 | CSS Property            | 값      |
| ------------ | ----------------------- | ------- |
| Primary/50   | --primitive-primary-50  | #e5fdf2 |
| Primary/100  | --primitive-primary-100 | #ccfae5 |
| Primary/200  | --primitive-primary-200 | #99f2ba |
| Primary/300  | --primitive-primary-300 | #66e690 |
| Primary/400  | --primitive-primary-400 | #33d966 |
| Primary/500  | --primitive-primary-500 | #00cd3c |
| Primary/600  | --primitive-primary-600 | #009930 |
| Primary/700  | --primitive-primary-700 | #007a26 |
| Primary/800  | --primitive-primary-800 | #005c1c |
| Primary/900  | --primitive-primary-900 | #003d12 |

### Grey

| Figma 변수명 | CSS Property         | 값      |
| ------------ | -------------------- | ------- |
| Grey/50      | --primitive-grey-50  | #f9f9f9 |
| Grey/100     | --primitive-grey-100 | #f2f2f2 |
| Grey/200     | --primitive-grey-200 | #dddddd |
| Grey/300     | --primitive-grey-300 | #bbbbbb |
| Grey/400     | --primitive-grey-400 | #999999 |
| Grey/500     | --primitive-grey-500 | #888888 |
| Grey/600     | --primitive-grey-600 | #666666 |
| Grey/700     | --primitive-grey-700 | #505050 |
| Grey/800     | --primitive-grey-800 | #333333 |
| Grey/900     | --primitive-grey-900 | #1a1a1a |

### Red

| Figma 변수명 | CSS Property        | 값      |
| ------------ | ------------------- | ------- |
| Red/50       | --primitive-red-50  | #fff5f5 |
| Red/100      | --primitive-red-100 | #ffeaeb |
| Red/200      | --primitive-red-200 | #ffd5d6 |
| Red/300      | --primitive-red-300 | #ffbfc1 |
| Red/400      | --primitive-red-400 | #ffa8ab |
| Red/500      | --primitive-red-500 | #ff9295 |
| Red/600      | --primitive-red-600 | #d94c5e |
| Red/700      | --primitive-red-700 | #aa2535 |
| Red/800      | --primitive-red-800 | #801020 |
| Red/900      | --primitive-red-900 | #4d0008 |

### Green

| Figma 변수명 | CSS Property          | 값      |
| ------------ | --------------------- | ------- |
| Green/50     | --primitive-green-50  | #f3f9e9 |
| Green/100    | --primitive-green-100 | #e2efc7 |
| Green/200    | --primitive-green-200 | #c4e090 |
| Green/300    | --primitive-green-300 | #add464 |
| Green/400    | --primitive-green-400 | #9cca42 |
| Green/500    | --primitive-green-500 | #8ac121 |
| Green/600    | --primitive-green-600 | #6e9a1a |
| Green/700    | --primitive-green-700 | #537414 |
| Green/800    | --primitive-green-800 | #374d0d |
| Green/900    | --primitive-green-900 | #1c2707 |

### Blue

| Figma 변수명 | CSS Property         | 값      |
| ------------ | -------------------- | ------- |
| Blue/50      | --primitive-blue-50  | #e6f7ff |
| Blue/100     | --primitive-blue-100 | #ccf0ff |
| Blue/200     | --primitive-blue-200 | #99e6f2 |
| Blue/300     | --primitive-blue-300 | #66c9e8 |
| Blue/400     | --primitive-blue-400 | #33b5e5 |
| Blue/500     | --primitive-blue-500 | #00a1f1 |
| Blue/600     | --primitive-blue-600 | #0078d7 |
| Blue/700     | --primitive-blue-700 | #0058b3 |
| Blue/800     | --primitive-blue-800 | #003a6b |
| Blue/900     | --primitive-blue-900 | #001a33 |

### Yellow

| Figma 변수명 | CSS Property           | 값      |
| ------------ | ---------------------- | ------- |
| Yellow/50    | --primitive-yellow-50  | #fff7d6 |
| Yellow/100   | --primitive-yellow-100 | #ffe7b8 |
| Yellow/200   | --primitive-yellow-200 | #fde9a8 |
| Yellow/300   | --primitive-yellow-300 | #fbe88b |
| Yellow/400   | --primitive-yellow-400 | #f7d96b |
| Yellow/500   | --primitive-yellow-500 | #f2c94c |
| Yellow/600   | --primitive-yellow-600 | #d97700 |
| Yellow/700   | --primitive-yellow-700 | #a65a00 |
| Yellow/800   | --primitive-yellow-800 | #6b4a00 |
| Yellow/900   | --primitive-yellow-900 | #3a2a00 |

### General / Alpha

| Figma 변수명     | CSS Property            | 값        | 용도                   |
| ---------------- | ----------------------- | --------- | ---------------------- |
| General/900      | --primitive-general-900 | #131927   | 메인 텍스트 베이스     |
| White/White 100% | --primitive-white-100   | #ffffff   | 불투명 흰색            |
| White/White 90%  | --primitive-white-90    | #ffffffe5 | 흰색 90%               |
| White/White 80%  | --primitive-white-80    | #ffffffcc | 흰색 80%               |
| White/White 70%  | --primitive-white-70    | #ffffffb2 | 흰색 70%               |
| White/White 60%  | --primitive-white-60    | #ffffff99 | 흰색 60%               |
| White/White 50%  | --primitive-white-50    | #ffffff80 | 흰색 50%               |
| White/White 40%  | --primitive-white-40    | #ffffff66 | 흰색 40%               |
| White/White 30%  | --primitive-white-30    | #ffffff4d | 흰색 30%               |
| White/White 20%  | --primitive-white-20    | #ffffff33 | 흰색 20% (보조 텍스트) |
| White/White 10%  | --primitive-white-10    | #ffffff1a | 흰색 10%               |
| Black/Black 100% | --primitive-black-100   | #000000   | 불투명 검정            |
| Black/Black 90%  | --primitive-black-90    | #000000e5 | 검정 90%               |
| Black/Black 80%  | --primitive-black-80    | #000000cc | 검정 80%               |
| Black/Black 70%  | --primitive-black-70    | #000000b2 | 검정 70%               |
| Black/Black 60%  | --primitive-black-60    | #00000099 | 검정 60%               |
| Black/Black 50%  | --primitive-black-50    | #00000080 | 검정 50%               |
| Black/Black 40%  | --primitive-black-40    | #00000066 | 검정 40%               |
| Black/Black 30%  | --primitive-black-30    | #0000004d | 검정 30%               |
| Black/Black 20%  | --primitive-black-20    | #00000033 | 검정 20%               |
| Black/Black 10%  | --primitive-black-10    | #0000001a | 검정 10%               |

## 색상 — Semantic

### Surface (배경)

| Figma 변수명       | CSS Property         | Alias                   | 용도              |
| ------------------ | -------------------- | ----------------------- | ----------------- |
| Surface/white      | --surface-white      | --primitive-white-100   | 기본 흰 배경      |
| Surface/black      | --surface-black      | --primitive-black-100   | 검정 배경         |
| Surface/grey       | --surface-grey       | --primitive-grey-100    | 회색 배경         |
| Surface/light grey | --surface-light-grey | --primitive-grey-50     | 연한 회색 배경    |
| Surface/accent     | --surface-accent     | --primitive-primary-500 | 강조(브랜드) 배경 |
| Surface/active     | --surface-active     | --primitive-primary-600 | 활성 상태 배경    |
| Surface/pressed    | --surface-pressed    | --primitive-primary-700 | 눌림 상태 배경    |
| Surface/secondary  | --surface-secondary  | --primitive-green-500   | 보조 강조 배경    |

### Text

| Figma 변수명             | CSS Property               | Alias                   | 용도                 |
| ------------------------ | -------------------------- | ----------------------- | -------------------- |
| Text/primary-black       | --text-primary-black       | --primitive-general-900 | 본문/주요 텍스트     |
| Text/primary-white       | --text-primary-white       | --primitive-white-100   | 흰 텍스트            |
| Text/secondary-white     | --text-secondary-white     | --primitive-white-20    | 보조 흰 텍스트(투명) |
| Text/secondary-dark-grey | --text-secondary-dark-grey | --primitive-grey-700    | 보조 다크그레이      |
| Text/grey                | --text-grey                | --primitive-grey-600    | 보조 텍스트          |
| Text/light-grey          | --text-light-grey          | --primitive-grey-300    | 약한 보조 텍스트     |
| Text/disabled            | --text-disabled            | --primitive-grey-400    | 비활성 텍스트        |
| Text/accent              | --text-accent              | --primitive-primary-500 | 강조 텍스트          |
| Text/secondary           | --text-secondary           | --primitive-green-500   | 보조 강조            |
| Text/text-info           | --text-info                | --primitive-blue-600    | 정보 텍스트          |
| Text/info                | --text-info-bright         | --primitive-blue-500    | 정보(밝은) 텍스트    |
| Text/success             | --text-success             | --primitive-primary-500 | 성공                 |
| Text/warning             | --text-warning             | --primitive-yellow-500  | 경고                 |
| Text/error               | --text-error               | --primitive-red-500     | 에러                 |

### Icon

| Figma 변수명    | CSS Property      | Alias                   | 용도        |
| --------------- | ----------------- | ----------------------- | ----------- |
| Icon/white      | --icon-white      | --primitive-white-100   | 흰 아이콘   |
| Icon/black      | --icon-black      | --primitive-black-100   | 검정 아이콘 |
| Icon/grey       | --icon-grey       | --primitive-grey-600    | 회색 아이콘 |
| Icon/light-grey | --icon-light-grey | --primitive-grey-300    | 연한 회색   |
| Icon/disabled   | --icon-disabled   | --primitive-grey-400    | 비활성      |
| Icon/accent     | --icon-accent     | --primitive-primary-500 | 강조 아이콘 |
| Icon/secondary  | --icon-secondary  | --primitive-green-500   | 보조        |
| Icon/success    | --icon-success    | --primitive-primary-500 | 성공        |
| Icon/info       | --icon-info       | --primitive-blue-500    | 정보        |
| Icon/warning    | --icon-warning    | --primitive-yellow-500  | 경고        |
| Icon/error      | --icon-error      | --primitive-red-500     | 에러        |

### Border

| Figma 변수명     | CSS Property       | Alias                   | 용도           |
| ---------------- | ------------------ | ----------------------- | -------------- |
| Border/default   | --border-default   | --primitive-grey-200    | 기본 보더      |
| Border/divider   | --border-divider   | --primitive-grey-100    | 구분선         |
| Border/grey      | --border-grey      | --primitive-grey-600    | 진한 회색 보더 |
| Border/disabled  | --border-disabled  | --primitive-grey-400    | 비활성 보더    |
| Border/accent    | --border-accent    | --primitive-primary-500 | 강조 보더      |
| Border/focused   | --border-focused   | --primitive-primary-800 | 포커스 보더    |
| Border/secondary | --border-secondary | --primitive-green-500   | 보조 보더      |

### Legacy aliases

| CSS Property           | Alias                | 용도        |
| ---------------------- | -------------------- | ----------- |
| --color-bg-primary     | --surface-white      | 주요 배경   |
| --color-bg-secondary   | --surface-light-grey | 보조 배경   |
| --color-text-primary   | --text-primary-black | 주요 텍스트 |
| --color-text-secondary | --text-grey          | 보조 텍스트 |
| --color-border-default | --border-default     | 기본 보더   |
| --color-brand-primary  | --surface-accent     | 브랜드 메인 |
| --color-status-success | --text-success       | 성공        |
| --color-status-error   | --text-error         | 에러        |

## 스페이싱

| Figma 변수명        | CSS Property  | 값   |
| ------------------- | ------------- | ---- |
| Spacing/spacing-xxs | --spacing-xxs | 4px  |
| Spacing/spacing-xs  | --spacing-xs  | 8px  |
| Spacing/spacing-sm  | --spacing-sm  | 12px |
| Spacing/spacing-md  | --spacing-md  | 16px |
| Spacing/spacing-lg  | --spacing-lg  | 20px |
| Spacing/spacing-xl  | --spacing-xl  | 24px |
| Spacing/spacing-2xl | --spacing-2xl | 32px |
| Spacing/spacing-3xl | --spacing-3xl | 40px |

## 반경 (Radius)

| Figma 변수명             | CSS Property  | 값     |
| ------------------------ | ------------- | ------ |
| Radius/radius-none       | --radius-none | 0px    |
| Radius/radius-xxs        | --radius-xxs  | 2px    |
| Radius/radius-xs         | --radius-xs   | 4px    |
| Radius/radius-sm         | --radius-sm   | 8px    |
| Radius/radius-lg         | --radius-lg   | 16px   |
| Spacing System/radius-xl | --radius-xl   | 24px   |
| (코드 내 추가)           | --radius-full | 9999px |

## 타이포그래피

### Font Family

| Figma 변수명                   | CSS Property        | 값                          |
| ------------------------------ | ------------------- | --------------------------- |
| font family/Font 1             | --font-family-sans  | "Pretendard", -apple-system |
| (Inter, Text Font/\*에서 사용) | --font-family-inter | "Inter", sans-serif         |

### Font Size

| Figma 변수명 | CSS Property   | 값   |
| ------------ | -------------- | ---- |
| font size/10 | --font-size-10 | 10px |
| font size/12 | --font-size-12 | 12px |
| font size/13 | --font-size-13 | 13px |
| font size/15 | --font-size-15 | 15px |
| font size/16 | --font-size-16 | 16px |
| font size/17 | --font-size-17 | 17px |

### Line Height

| Figma 변수명   | CSS Property     | 값   |
| -------------- | ---------------- | ---- |
| line height/13 | --line-height-13 | 13px |
| line height/14 | --line-height-14 | 14px |
| line height/16 | --line-height-16 | 16px |
| line height/18 | --line-height-18 | 18px |
| line height/28 | --line-height-28 | 28px |
| line height/58 | --line-height-58 | 58px |

### Font Weight

| Figma 변수명    | CSS Property           | 값  |
| --------------- | ---------------------- | --- |
| font weight/400 | --font-weight-regular  | 400 |
| (코드 내 추가)  | --font-weight-medium   | 500 |
| font weight/600 | --font-weight-semibold | 600 |
| font weight/700 | --font-weight-bold     | 700 |

### Text Styles (composite)

| Figma 변수명                      | CSS Prefix                    | 폰트 / 크기 / 라인높이 / 굵기  |
| --------------------------------- | ----------------------------- | ------------------------------ |
| Text Font/H1                      | --text-h1-\*                  | Inter / 48px / 58px / 600      |
| Text Font/H5                      | --text-h5-\*                  | Inter / 24px / 28px / 600      |
| Text Font/B1. Body                | --text-body-\*                | Inter / 16px / 24px / 400      |
| www.melon.com/Pretendard/SemiBold | --text-pretendard-semibold-\* | Pretendard / 13px / 16px / 600 |
| www.melon.com/Pretendard/Bold     | --text-pretendard-bold-\*     | Pretendard / 12px / 14px / 700 |
| www.melon.com/Pretendard/Regular  | --text-pretendard-regular-\*  | Pretendard / 12px / 14px / 400 |

### Legacy text-size aliases

| CSS Property | 값       |
| ------------ | -------- |
| --text-sm    | 0.875rem |
| --text-base  | 1rem     |
| --text-lg    | 1.125rem |

## 섀도 (Shadow)

| Figma 변수명         | CSS Property    | 값                            |
| -------------------- | --------------- | ----------------------------- |
| Shadow/shadow-small  | --shadow-small  | 0 2px 4px 0 rgb(0 0 0 / .05)  |
| Shadow/shadow-medium | --shadow-medium | 0 4px 12px 0 rgb(0 0 0 / .08) |
| Shadow/shadow-large  | --shadow-large  | 0 8px 24px 0 rgb(0 0 0 / .12) |
| (legacy alias)       | --shadow-sm     | = --shadow-small              |
| (legacy alias)       | --shadow-md     | = --shadow-medium             |
| (legacy alias)       | --shadow-lg     | = --shadow-large              |

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--color-*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그
