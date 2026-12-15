import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";
import { SvgXml } from "react-native-svg";
import { pizzeriaExtraSvgColors, theme } from "@/view/theme";

type SceneProps = { width: number; height: number };

const mariaPizzeriaXml = `<svg width="312" height="230" viewBox="0 0 312 230" fill="none" xmlns="http://www.w3.org/2000/svg">



<path d="M147 62C159.703 62 170 51.7025 170 39C170 26.2975 159.703 16 147 16C134.297 16 124 26.2975 124 39C124 51.7025 134.297 62 147 62Z" fill="${pizzeriaExtraSvgColors.cED7354}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M147 57C156.941 57 165 48.9411 165 39C165 29.0589 156.941 21 147 21C137.059 21 129 29.0589 129 39C129 48.9411 137.059 57 147 57Z" fill="${pizzeriaExtraSvgColors.cFFFDF1}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M147 27V39L157 44" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M147 41.5C148.381 41.5 149.5 40.3807 149.5 39C149.5 37.6193 148.381 36.5 147 36.5C145.619 36.5 144.5 37.6193 144.5 39C144.5 40.3807 145.619 41.5 147 41.5Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M124 164V124C124 96.6667 138 83 166 83C193.333 83 207 96.6667 207 124V164H124Z" fill="${pizzeriaExtraSvgColors.cD76C49}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M130 107H150M182 107H201M158 86V100M184 90L178 101M127 129H139M195 129H207" stroke-width="3" stroke="${pizzeriaExtraSvgColors.cA74F36}"/>
<path d="M142 153V127C142 111 150 103 166 103C182 103 190 111 190 127V153H142Z" fill="${pizzeriaExtraSvgColors.c583629}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M149 150C143.667 141.333 145.667 132.667 155 124C153 134 155.333 138.667 162 138C169.333 133.333 172.333 126.333 171 117C184.333 129.667 187.667 140.667 181 150H149Z" fill="${pizzeriaExtraSvgColors.cF89C36}"/>
<path d="M158 150C154 144.667 155.667 139.667 163 135C162.333 140.333 164.667 142 170 140C177.333 144.667 178.667 148 174 150H158Z" fill="${pizzeriaExtraSvgColors.cFFD75F}"/>
<path d="M119 155H212V170H119V155Z" fill="${pizzeriaExtraSvgColors.cBE825A}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M128 170H204V214H128V170Z" fill="${pizzeriaExtraSvgColors.cE3AA75}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M129 190H203M166 171V189M147 191V213M184 191V213" stroke-width="3" stroke="${pizzeriaExtraSvgColors.cAE714D}"/>
<path d="M39 168H91L92 215H72L65 187L59 215H39V168Z" fill="${pizzeriaExtraSvgColors.c526763}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M39 208H59V220H31C29 215.333 31.6667 211.333 39 208ZM73 208H91L101 215V220H73V208Z" fill="${pizzeriaExtraSvgColors.c583629}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M38 48C50.6667 33.3333 65.6667 32 83 44C93.6667 55.3333 96.6667 72.6667 92 96L38 100C31.3333 82.6667 31.3333 65.3333 38 48Z" fill="${pizzeriaExtraSvgColors.c683C2D}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M45 94C57.6667 88 70.3333 88.6667 83 96L103 118L90 135L89 178H37L36 133L23 122L32 103L45 94Z" fill="${pizzeriaExtraSvgColors.cFFFDF1}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M46 94L63 110L82 95L77 116L65 112L59 126L53 114L46 94Z" fill="${pizzeriaExtraSvgColors.cEC6750}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M55 77V96C62.3333 100.667 69 100.333 75 95V77H55Z" fill="${pizzeriaExtraSvgColors.cE8A471}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M41 53C55 40.3333 70.3333 40.3333 87 53L86 75C82.6667 87.6667 75.3333 93 64 91C51.3333 89.6667 43.6667 82.6667 41 70C36.3333 68.6667 34.6667 65.6667 36 61C36.6667 57.6667 38.3333 57 41 59V53Z" fill="${pizzeriaExtraSvgColors.cF2B37D}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M42 57L43 45L82 43L89 62C79.6667 60 73.3333 55.6667 70 49C62 56.3333 52.6667 59 42 57Z" fill="${pizzeriaExtraSvgColors.c683C2D}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M41 44C30.3333 42.6667 26.3333 37.3333 29 28C30.3333 21.3333 35 18.3333 43 19C45 11 50.3333 8.66667 59 12C67 6.66667 74 8 80 16C90.6666 13.3333 97 17 99 27C101 35.6667 96.6666 41.3333 86 44L85 52H42L41 44Z" fill="${pizzeriaExtraSvgColors.cFFFDF1}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M43 42H85M53 30L55 40M73 29L72 40" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.cD4C9B8}"/>
<path d="M49 64L55 62M73 62L79 64M57 79C62.3333 83 68 82.3333 74 77" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M53 71.5C54.3807 71.5 55.5 70.3807 55.5 69C55.5 67.6193 54.3807 66.5 53 66.5C51.6193 66.5 50.5 67.6193 50.5 69C50.5 70.3807 51.6193 71.5 53 71.5Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M76 71.5C77.3807 71.5 78.5 70.3807 78.5 69C78.5 67.6193 77.3807 66.5 76 66.5C74.6193 66.5 73.5 67.6193 73.5 69C73.5 70.3807 74.6193 71.5 76 71.5Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M27 121C23.6667 133 27.6667 142.333 39 149L53 154L58 145L41 134L40 128L27 121ZM96 121L111 141L131 143V154C116.333 157.333 106.333 156 101 150L86 133L96 121Z" fill="${pizzeriaExtraSvgColors.cF2B37D}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M65 129V165" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M73 138C74.1046 138 75 137.105 75 136C75 134.895 74.1046 134 73 134C71.8954 134 71 134.895 71 136C71 137.105 71.8954 138 73 138Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M73 152C74.1046 152 75 151.105 75 150C75 148.895 74.1046 148 73 148C71.8954 148 71 148.895 71 150C71 151.105 71.8954 152 73 152Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M109 177H118V219H109V177ZM180 177H189V219H180V177Z" fill="${pizzeriaExtraSvgColors.cB37A50}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M196 165H103C101.343 165 100 166.343 100 168V176C100 177.657 101.343 179 103 179H196C197.657 179 199 177.657 199 176V168C199 166.343 197.657 165 196 165Z" fill="${pizzeriaExtraSvgColors.cE0AD74}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M133 162C131 152.667 135 147.667 145 147C155.667 145 163.333 148 168 156C172 162.667 168 166 156 166H142C137.333 166 134.333 164.667 133 162Z" fill="${pizzeriaExtraSvgColors.cFFE0A0}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M117 166C121.971 166 126 161.971 126 157C126 152.029 121.971 148 117 148C112.029 148 108 152.029 108 157C108 161.971 112.029 166 117 166Z" fill="${pizzeriaExtraSvgColors.cEB5039}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M117 149L113 145M122 146L117 150V143" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c477744}"/>
<path d="M144 152C148.667 150 152.667 150.333 156 153" stroke-width="2" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.cD8B77E}"/>
</svg>
`;
export const MariaPizzeria = ({
  width,
  height,
  animated = true
}: SceneProps & { animated?: boolean }) => {
  const [blinking, setBlinking] = useState(false);
  const [flameFrame, setFlameFrame] = useState(0);

  useEffect(() => {
    let mounted = true;
    let changed = false;
    let timer: ReturnType<typeof setInterval> | undefined;

    const configure = (reduced: boolean) => {
      if (!mounted) return;
      clearInterval(timer);
      setFlameFrame(0);

      if (animated && !reduced) {
        timer = setInterval(() => {
          setFlameFrame((frame) => (frame + 1) % 4);
        }, theme.motion.duration.medium);
      }
    };

    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      (enabled) => {
        changed = true;
        configure(enabled);
      }
    );

    void AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (!changed) configure(enabled);
      })
      .catch(() => configure(true));

    return () => {
      mounted = false;
      clearInterval(timer);
      subscription.remove();
    };
  }, [animated]);

  useEffect(() => {
    let mounted = true;
    let preferenceChanged = false;
    let blinkTimer: ReturnType<typeof setTimeout>;
    let openTimer: ReturnType<typeof setTimeout>;

    const stop = () => {
      clearTimeout(blinkTimer);
      clearTimeout(openTimer);
    };

    const scheduleBlink = () => {
      blinkTimer = setTimeout(() => {
        if (!mounted) return;

        setBlinking(true);

        openTimer = setTimeout(() => {
          if (!mounted) return;

          setBlinking(false);
          scheduleBlink();
        }, theme.motion.duration.short);
      }, 4200);
    };

    const configure = (reduced: boolean) => {
      if (!mounted) return;

      stop();
      setBlinking(false);

      if (animated && !reduced) {
        scheduleBlink();
      }
    };

    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      (enabled) => {
        preferenceChanged = true;
        configure(enabled);
      }
    );

    void AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (!preferenceChanged) configure(enabled);
      })
      .catch(() => configure(true));

    return () => {
      mounted = false;
      stop();
      subscription.remove();
    };
  }, [animated]);

  const xml = blinking
    ? mariaPizzeriaXml.replace(
        /<path d="M53 71\.5[^"]*"[^>]*\/>\s*<path d="M76 71\.5[^"]*"[^>]*\/>/,
        `<path d="M50.5 69Q53 71 55.5 69M73.5 69Q76 71 78.5 69"
          stroke="${pizzeriaExtraSvgColors.c583629}"
          stroke-width="2" stroke-linecap="round"/>`
      )
    : mariaPizzeriaXml;

  const flameScale = [1, 0.94, 1.03, 0.97][flameFrame];

  const animatedXml = xml.replace(
    /(<path d="M149 150[^"]*"[^>]*\/>\s*<path d="M158 150[^"]*"[^>]*\/>)/,
    `<g transform="translate(166 150) scale(1 ${flameScale}) translate(-166 -150)">$1</g>`
  );

  return <SvgXml
    xml={animatedXml}
    width={width}
    height={height}
    style={{ backgroundColor: theme.color.canvas }}
  />;
};

const wesleyPackingStationXml = `<svg width="312" height="230" viewBox="0 0 312 230" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M126 20V137M200 20V137" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M119 53H207V61H119V53ZM119 103H207V111H119V103Z" fill="${pizzeriaExtraSvgColors.cC7905C}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M132 40H192V52H132V40ZM137 27H196V40H137V27ZM130 89H191V102H130V89ZM136 76H198V89H136V76Z" fill="${pizzeriaExtraSvgColors.cEDC38B}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M155 45H170M158 32H174M154 94H170M159 81H175" stroke-width="2" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.cB78251}"/>
<path d="M38 168H91L93 214H73L65 186L59 214H38V168Z" fill="${pizzeriaExtraSvgColors.c3D6478}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M38 209H59V221H29C27.6666 216.333 30.6666 212.333 38 209ZM74 209H93L103 216V221H74V209Z" fill="${pizzeriaExtraSvgColors.cFFF9E8}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M42 96C55.3333 90.6667 69 91.3333 83 98L105 119L93 137L92 178H36L35 136L22 128L28 110L42 96Z" fill="${pizzeriaExtraSvgColors.c4892BE}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M47 95L63 108L81 96L78 115L64 110L54 118L47 95Z" fill="${pizzeriaExtraSvgColors.cAAD6DD}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M53 78V98L64 108L75 97V78H53Z" fill="${pizzeriaExtraSvgColors.cA86844}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M39 49C53.6667 34.3333 69.6667 34.3333 87 49V73C84.3334 85.6667 76.6667 92.3333 64 93C51.3334 91.6667 43.3334 85.6667 40 75C34 75 31.3334 71.6667 32 65C32 61.6667 34.3334 60.6667 39 62V49Z" fill="${pizzeriaExtraSvgColors.cBA7C51}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M39 62L37 47L82 40L89 56L82 63L78 48L48 52L46 64L39 62Z" fill="${pizzeriaExtraSvgColors.c49362E}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M34 47C34 29 43 20 61 20C77.6667 20 86.6667 28.6667 88 46L96 51C80 56.3333 61.3333 56.6667 40 52L34 47Z" fill="${pizzeriaExtraSvgColors.c3989B9}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M51 44C67.6667 41.3333 83 42.6667 97 48C101.667 50 101.333 52.3333 96 55C80 57.6667 65 56 51 50V44Z" fill="${pizzeriaExtraSvgColors.c63B5D2}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M60 24C53.3333 28 50.3333 34 51 42" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c236A99}"/>
<path d="M48 64L54 63M73 63L80 65M56 79C62 83.6667 68.3333 83.3333 75 78" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M52 72C53.3807 72 54.5 70.6569 54.5 69C54.5 67.3431 53.3807 66 52 66C50.6193 66 49.5 67.3431 49.5 69C49.5 70.6569 50.6193 72 52 72Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M77 73C78.3807 73 79.5 71.6569 79.5 70C79.5 68.3431 78.3807 67 77 67C75.6193 67 74.5 68.3431 74.5 70C74.5 71.6569 75.6193 73 77 73Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M25.9999 126C23.9999 138 29.6666 146.667 42.9999 152L71.9999 159L76.9999 149L46.9999 139L39.9999 131L25.9999 126ZM98.9999 123L112 138L138 132L142 141L113 151C107.667 152.333 100.333 148 90.9999 138L98.9999 123Z" fill="${pizzeriaExtraSvgColors.cBA7C51}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M108 174H118V220H108V174ZM198 174H208V220H198V174Z" fill="${pizzeriaExtraSvgColors.c8DA6A6}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M118 201H198V210H118V201Z" fill="${pizzeriaExtraSvgColors.cB9CCCA}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M216 165H99C97.3431 165 96 166.343 96 168V175C96 176.657 97.3431 178 99 178H216C217.657 178 219 176.657 219 175V168C219 166.343 217.657 165 216 165Z" fill="${pizzeriaExtraSvgColors.cE3B580}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M121 148L113 116H168L181 146L121 148Z" fill="${pizzeriaExtraSvgColors.cD4A169}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M126 139L121 122H163L171 139H126Z" fill="${pizzeriaExtraSvgColors.cF2D2A1}" stroke-width="2" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.cB98452}"/>
<path d="M121 146H181L203 160L140 162L121 146Z" fill="${pizzeriaExtraSvgColors.cE4B67D}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M160 160C175.464 160 188 156.866 188 153C188 149.134 175.464 146 160 146C144.536 146 132 149.134 132 153C132 156.866 144.536 160 160 160Z" fill="${pizzeriaExtraSvgColors.cDB963C}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M160 156.5C172.703 156.5 183 154.485 183 152C183 149.515 172.703 147.5 160 147.5C147.297 147.5 137 149.515 137 152C137 154.485 147.297 156.5 160 156.5Z" fill="${pizzeriaExtraSvgColors.cFFD65C}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.cE5653D}"/>
<path d="M148 153C149.933 153 151.5 152.105 151.5 151C151.5 149.895 149.933 149 148 149C146.067 149 144.5 149.895 144.5 151C144.5 152.105 146.067 153 148 153Z" fill="${pizzeriaExtraSvgColors.cE54B35}"/>
<path d="M164 152C165.933 152 167.5 151.105 167.5 150C167.5 148.895 165.933 148 164 148C162.067 148 160.5 148.895 160.5 150C160.5 151.105 162.067 152 164 152Z" fill="${pizzeriaExtraSvgColors.cE54B35}"/>
<path d="M170 156C171.933 156 173.5 155.105 173.5 154C173.5 152.895 171.933 152 170 152C168.067 152 166.5 152.895 166.5 154C166.5 155.105 168.067 156 170 156Z" fill="${pizzeriaExtraSvgColors.cE54B35}"/>
<path d="M121 146L140 158L203 157V166H140L121 153V146Z" fill="${pizzeriaExtraSvgColors.cE9BE87}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M140 158V166" stroke-width="2" stroke="${pizzeriaExtraSvgColors.cB98452}"/>
</svg>
`;
export const WesleyPackingStation = ({ width, height }: SceneProps) => (
  <SvgXml xml={wesleyPackingStationXml} width={width} height={height} />
);

const beatrizIngredientCounterXml = `<svg width="312" height="230" viewBox="0 0 312 230" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M125 55H19C17.8954 55 17 55.8954 17 57V62C17 63.1046 17.8954 64 19 64H125C126.105 64 127 63.1046 127 62V57C127 55.8954 126.105 55 125 55Z" fill="${pizzeriaExtraSvgColors.cB67A4D}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M41 24H29C26.2386 24 24 26.2386 24 29V49C24 51.7614 26.2386 54 29 54H41C43.7614 54 46 51.7614 46 49V29C46 26.2386 43.7614 24 41 24Z" fill="${pizzeriaExtraSvgColors.cF8D06A}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M46 20H24C22.8954 20 22 20.8954 22 22V26C22 27.1046 22.8954 28 24 28H46C47.1046 28 48 27.1046 48 26V22C48 20.8954 47.1046 20 46 20Z" fill="${pizzeriaExtraSvgColors.cE95F45}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M113 26H99C96.2386 26 94 28.2386 94 31V49C94 51.7614 96.2386 54 99 54H113C115.761 54 118 51.7614 118 49V31C118 28.2386 115.761 26 113 26Z" fill="${pizzeriaExtraSvgColors.cA9C879}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M118 22H94C92.8954 22 92 22.8954 92 24V27C92 28.1046 92.8954 29 94 29H118C119.105 29 120 28.1046 120 27V24C120 22.8954 119.105 22 118 22Z" fill="${pizzeriaExtraSvgColors.cFFF9E6}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M38 50C32.6666 38 35.6666 30 47 26C53.6666 15.3333 63.6666 15.3333 77 26C91 26 99 33 101 47C109 58.3333 108.667 69.6667 100 81L94 107H41L35 79C27 69.6667 28 60 38 50Z" fill="${pizzeriaExtraSvgColors.c4F3430}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M47 99C61 91.6666 75 92.3333 89 101L109 127L94 141L96 182H41L38 141L23 131L32 110L47 99Z" fill="${pizzeriaExtraSvgColors.cFFF5DB}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M47 99L54 119H81L85 99L94 104L90 127L99 187H38L46 127L40 103L47 99Z" fill="${pizzeriaExtraSvgColors.c4B9871}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M57 81V102C64.3333 107.333 71.6667 107 79 101V80L57 81Z" fill="${pizzeriaExtraSvgColors.cB9744D}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M43 53C57.6667 39 73.3334 39 90 53V76C86.6667 88.6667 79.3334 95.3333 68 96C54.6667 94 46.3334 87.6667 43 77C37.6667 77 35.3334 74 36 68C36 64.6667 38.3334 63.6667 43 65V53Z" fill="${pizzeriaExtraSvgColors.cC88959}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M41 59L43 43C58.3333 33 74.3333 34 91 46L93 63C82.3333 63 74.3333 57.6667 69 47C63.6667 55 54.3333 59 41 59Z" fill="${pizzeriaExtraSvgColors.c4F3430}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M40 44C56.6667 32.6667 74 32.6667 92 44L94 51C74.6667 41.6667 56.6667 41.6667 40 51V44Z" fill="${pizzeriaExtraSvgColors.cF1BA4E}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M50 65L57 64M76 64L83 66M60 82C66 87.3333 72.3333 87 79 81" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M54 74C55.3807 74 56.5 72.6569 56.5 71C56.5 69.3431 55.3807 68 54 68C52.6193 68 51.5 69.3431 51.5 71C51.5 72.6569 52.6193 74 54 74Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M80 75C81.3807 75 82.5 73.6569 82.5 72C82.5 70.3431 81.3807 69 80 69C78.6193 69 77.5 70.3431 77.5 72C77.5 73.6569 78.6193 75 80 75Z" fill="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M43 86C45.2091 86 47 84.2091 47 82C47 79.7909 45.2091 78 43 78C40.7909 78 39 79.7909 39 82C39 84.2091 40.7909 86 43 86Z" fill="${pizzeriaExtraSvgColors.cFFD45B}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M27 127C23.6667 137 28 145.667 40 153L55 156L60 148L42 137L41 133L27 127ZM100 127L111 141L129 124L138 130C132 142 124.667 150 116 154C108.667 156 100 151.333 90 140L100 127Z" fill="${pizzeriaExtraSvgColors.cC88959}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M127 104L151 109L146 141L122 136L127 104Z" fill="${pizzeriaExtraSvgColors.cFFFDF1}" stroke-width="3" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M127 128C122.333 123.333 119.333 123.667 118 129C116.667 133.667 119 137 125 139L130 134L127 128Z" fill="${pizzeriaExtraSvgColors.cC88959}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M19 177H212V221H19V177Z" fill="${pizzeriaExtraSvgColors.cD5A268}" stroke-width="4" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M13 166H218V180H13V166Z" fill="${pizzeriaExtraSvgColors.cF0C78B}" stroke-width="4" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M82 184V218M150 184V218" stroke-width="3" stroke="${pizzeriaExtraSvgColors.cB67B4D}"/>
<path d="M43 192H58M106 192H123M171 192H188" stroke-width="3" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M34 159C43.3888 159 51 156.314 51 153C51 149.686 43.3888 147 34 147C24.6112 147 17 149.686 17 153C17 156.314 24.6112 159 34 159Z" fill="${pizzeriaExtraSvgColors.cFFF7DD}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M27 155C29.2091 155 31 153.209 31 151C31 148.791 29.2091 147 27 147C24.7909 147 23 148.791 23 151C23 153.209 24.7909 155 27 155Z" fill="${pizzeriaExtraSvgColors.c627044}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M37 152C39.2091 152 41 150.209 41 148C41 145.791 39.2091 144 37 144C34.7909 144 33 145.791 33 148C33 150.209 34.7909 152 37 152Z" fill="${pizzeriaExtraSvgColors.c627044}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M43 157C45.2091 157 47 155.209 47 153C47 150.791 45.2091 149 43 149C40.7909 149 39 150.791 39 153C39 155.209 40.7909 157 43 157Z" fill="${pizzeriaExtraSvgColors.c627044}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M17 154C18.3333 164.667 24 169.667 34 169C44 169.667 49.6667 164.667 51 154C39.6667 158 28.3333 158 17 154Z" fill="${pizzeriaExtraSvgColors.c85BEB3}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M74 159C83.3888 159 91 156.314 91 153C91 149.686 83.3888 147 74 147C64.6112 147 57 149.686 57 153C57 156.314 64.6112 159 74 159Z" fill="${pizzeriaExtraSvgColors.cFFF7DD}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M63 152V146H59C61 138.667 64.3333 136.333 69 139C73 139.667 75 142 75 146H70V153L63 152ZM78 155V148H74C76 141.333 79.3333 139.333 84 142C87.3333 143.333 89 145.667 89 149H84V155H78Z" fill="${pizzeriaExtraSvgColors.cE7D3AF}" stroke-width="2" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M57 154C58.3333 164.667 64 169.667 74 169C84 169.667 89.6667 164.667 91 154C79.6667 158 68.3333 158 57 154Z" fill="${pizzeriaExtraSvgColors.cF5BE58}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M97 154L100 146L106 148L110 141L115 145L121 143L129 155L97 154Z" fill="${pizzeriaExtraSvgColors.cFFD255}" stroke-width="2" stroke-linejoin="round" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M107 150L113 152M118 148L122 152" stroke-width="2" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.cE4A337}"/>
<path d="M96 154C97.3333 164.667 103 169.667 113 169C123 169.667 128.667 164.667 130 154C118.667 158 107.333 158 96 154Z" fill="${pizzeriaExtraSvgColors.c85BEB3}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M156 159C165.941 159 174 156.314 174 153C174 149.686 165.941 147 156 147C146.059 147 138 149.686 138 153C138 156.314 146.059 159 156 159Z" fill="${pizzeriaExtraSvgColors.cFFF7DD}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M148 157C151.866 157 155 153.866 155 150C155 146.134 151.866 143 148 143C144.134 143 141 146.134 141 150C141 153.866 144.134 157 148 157Z" fill="${pizzeriaExtraSvgColors.cEE563C}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M162 155C165.866 155 169 151.866 169 148C169 144.134 165.866 141 162 141C158.134 141 155 144.134 155 148C155 151.866 158.134 155 162 155Z" fill="${pizzeriaExtraSvgColors.cEE563C}" stroke-width="2" stroke="${pizzeriaExtraSvgColors.c583629}"/>
<path d="M158 141L162 144L165 140M145 143L148 146L151 142" stroke-width="2" stroke-linecap="round" stroke="${pizzeriaExtraSvgColors.c4E7947}"/>
<path d="M138 154C139.333 164.667 145.333 169.667 156 169C166.667 169.667 172.667 164.667 174 154C162 158 150 158 138 154Z" fill="${pizzeriaExtraSvgColors.cF5BE58}" stroke-width="3" stroke="${pizzeriaExtraSvgColors.c583629}"/>
</svg>
`;
export const BeatrizIngredientCounter = ({ width, height }: SceneProps) => (
  <SvgXml xml={beatrizIngredientCounterXml} width={width} height={height} />
);
