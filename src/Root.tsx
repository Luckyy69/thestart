import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { ScorchieShort, SCORCHIE_FRAMES } from "./videos/scorchie/Scorchie";
import { GimliShort, GIMLI_FRAMES } from "./videos/gimli/Gimli";
import { ApolloShort, APOLLO_FRAMES } from "./videos/apollo/Apollo";
import { MinersShort, MINERS_FRAMES } from "./videos/miners/Miners";
import { EmuShort, EMU_FRAMES } from "./videos/emu/Emu";
import { BurpShort, BURP_FRAMES } from "./videos/burp/Burp";
import { OuchShort, OUCH_FRAMES } from "./videos/ouch/Ouch";
import { TickleShort, TICKLE_FRAMES } from "./videos/tickle/Tickle";
import { SneezeShort, SNEEZE_FRAMES } from "./videos/sneeze/Sneeze";
import { HiccupShort, HICCUP_FRAMES } from "./videos/hiccup/Hiccup";
import { VoiceShort, VOICE_FRAMES } from "./videos/voice/Voice";
import { JerkShort, JERK_FRAMES } from "./videos/jerk/Jerk";
import { WrinkleShort, WRINKLE_FRAMES } from "./videos/wrinkle/Wrinkle";
import { GooseShort, GOOSE_FRAMES } from "./videos/goose/Goose";
import { FreezeShort, FREEZE_FRAMES } from "./videos/freeze/Freeze";
import { GrowlShort, GROWL_FRAMES } from "./videos/growl/Growl";
import { FunnyShort, FUNNY_FRAMES } from "./videos/funny/Funny";
import { KnuckleShort, KNUCKLE_FRAMES } from "./videos/knuckle/Knuckle";
import { EarShort, EAR_FRAMES } from "./videos/ear/Ear";
import { OnionShort, ONION_FRAMES } from "./videos/onion/Onion";
import { AsleepShort, ASLEEP_FRAMES } from "./videos/asleep/Asleep";
import { DoorShort, DOOR_FRAMES } from "./videos/door/Door";
import { HeadrushShort, HEADRUSH_FRAMES } from "./videos/headrush/Headrush";
import { DizzyShort, DIZZY_FRAMES } from "./videos/dizzy/Dizzy";
import { YawnShort, YAWN_FRAMES } from "./videos/yawn/Yawn";
import { FloatersShort, FLOATERS_FRAMES } from "./videos/floaters/Floaters";
import { BlushShort, BLUSH_FRAMES } from "./videos/blush/Blush";
import { NoseShort, NOSE_FRAMES } from "./videos/nose/Nose";
import { ChiliShort, CHILI_FRAMES } from "./videos/chili/Chili";
import { HangryShort, HANGRY_FRAMES } from "./videos/hangry/Hangry";
import { ShowerShort, SHOWER_FRAMES } from "./videos/shower/Shower";
import { DejaShort, DEJA_FRAMES } from "./videos/deja/Deja";
import { ButterflyShort, BUTTERFLY_FRAMES } from "./videos/butterfly/Butterfly";
import { NostrilShort, NOSTRIL_FRAMES } from "./videos/nostril/Nostril";
import { WeightShort, WEIGHT_FRAMES } from "./videos/weight/Weight";
import { FingerShort, FINGER_FRAMES } from "./videos/finger/Finger";
import { BlindShort, BLIND_FRAMES } from "./videos/blind/Blind";
import { HumShort, HUM_FRAMES } from "./videos/hum/Hum";
import { SwallowShort, SWALLOW_FRAMES } from "./videos/swallow/Swallow";
import { EigengrauShort, EIGENGRAU_FRAMES } from "./videos/eigengrau/Eigengrau";
import { TallShort, TALL_FRAMES } from "./videos/tall/Tall";
import { RulerShort, RULER_FRAMES } from "./videos/ruler/Ruler";
import { TwoNoseShort, TWONOSE_FRAMES } from "./videos/twonose/TwoNose";
import { GhostShort, GHOST_FRAMES } from "./videos/ghost/Ghost";
import { RumbleShort, RUMBLE_FRAMES } from "./videos/rumble/Rumble";
import { FloatShort, FLOAT_FRAMES } from "./videos/float/Float";
import { MirrorShort, MIRROR_FRAMES } from "./videos/mirror/Mirror";
import { SpareShort, SPARE_FRAMES } from "./videos/spare/Spare";
import { SmellShort, SMELL_FRAMES } from "./videos/smell/Smell";
import { SixShort, SIX_FRAMES } from "./videos/six/Six";
import { GlowShort, GLOW_FRAMES } from "./videos/glow/Glow";
import { EarwormShort, EARWORM_FRAMES } from "./videos/earworm/Earworm";
import { BuzzShort, BUZZ_FRAMES } from "./videos/buzz/Buzz";
import { NameShort, NAME_FRAMES } from "./videos/name/Name";
import { AlarmShort, ALARM_FRAMES } from "./videos/alarm/Alarm";
import { ItchShort, ITCH_FRAMES } from "./videos/itch/Itch";
import { StareShort, STARE_FRAMES } from "./videos/stare/Stare";
import { ChillsShort, CHILLS_FRAMES } from "./videos/chills/Chills";
import { BlinkShort, BLINK_FRAMES } from "./videos/blink/Blink";
import { RightEarShort, RIGHTEAR_FRAMES } from "./videos/rightear/RightEar";
import { StomachShort, STOMACH_FRAMES } from "./videos/stomach/Stomach";
import { BabyMemShort, BABYMEM_FRAMES } from "./videos/babymem/BabyMem";
import { UpsideShort, UPSIDE_FRAMES } from "./videos/upside/Upside";
import { BonesShort, BONES_FRAMES } from "./videos/bones/Bones";
import { PastShort, PAST_FRAMES } from "./videos/past/Past";
import { DreamsShort, DREAMS_FRAMES } from "./videos/dreams/Dreams";
import { HotelShort, HOTEL_FRAMES } from "./videos/hotel/Hotel";
import { BrainfuelShort, BRAINFUEL_FRAMES } from "./videos/brainfuel/Brainfuel";
import { EarsShort, EARS_FRAMES } from "./videos/ears/Ears";
import { BrainwashShort, BRAINWASH_FRAMES } from "./videos/brainwash/Brainwash";
import { PlanefoodShort, PLANEFOOD_FRAMES } from "./videos/planefood/Planefood";
import { MosquitoShort, MOSQUITO_FRAMES } from "./videos/mosquito/Mosquito";
import { LaughShort, LAUGH_FRAMES } from "./videos/laugh/Laugh";
import { FearsmellShort, FEARSMELL_FRAMES } from "./videos/fearsmell/Fearsmell";
import { EyetwitchShort, EYETWITCH_FRAMES } from "./videos/eyetwitch/Eyetwitch";
import { LemonShort, LEMON_FRAMES } from "./videos/lemon/Lemon";
import { PitbullShort, PITBULL_FRAMES } from "./videos/pitbull/Pitbull";
import { StepShort, STEP_FRAMES } from "./videos/step/Step";
import { TongueShort, TONGUE_FRAMES } from "./videos/tongue/Tongue";
import { TripbackShort, TRIPBACK_FRAMES } from "./videos/tripback/Tripback";
import { HappytearsShort, HAPPYTEARS_FRAMES } from "./videos/happytears/Happytears";
import { CallnameShort, CALLNAME_FRAMES } from "./videos/callname/Callname";
import { SlowtimeShort, SLOWTIME_FRAMES } from "./videos/slowtime/Slowtime";
import { RainsmellShort, RAINSMELL_FRAMES } from "./videos/rainsmell/Rainsmell";
import { FaceseeShort, FACESEE_FRAMES } from "./videos/facesee/Facesee";
import { BlocksShort, BLOCKS_FRAMES } from "./videos/blocks/Blocks";
import { EggShort, EGG_FRAMES } from "./videos/egg/Egg";
import { ParkingShort, PARKING_FRAMES } from "./videos/parking/Parking";
import { QueueShort, QUEUE_FRAMES } from "./videos/queue/Queue";
import { MoonShort, MOON_FRAMES } from "./videos/moon/Moon";
import { SandwichShort, SANDWICH_FRAMES } from "./videos/sandwich/Sandwich";
import { KeysShort, KEYS_FRAMES } from "./videos/keys/Keys";
import { MintShort, MINT_FRAMES } from "./videos/mint/Mint";
import { CringeShort, CRINGE_FRAMES } from "./videos/cringe/Cringe";
import { CrunchShort, CRUNCH_FRAMES } from "./videos/crunch/Crunch";
import { PetvoiceShort, PETVOICE_FRAMES } from "./videos/petvoice/Petvoice";
import { ElevenShort, ELEVEN_FRAMES } from "./videos/eleven/Eleven";
import { BuiltShort, BUILT_FRAMES } from "./videos/built/Built";
import { LeftShort, LEFT_FRAMES } from "./videos/left/Left";
import { BassShort, BASS_FRAMES } from "./videos/bass/Bass";
import { DessertShort, DESSERT_FRAMES } from "./videos/dessert/Dessert";
import { WatchedShort, WATCHED_FRAMES } from "./videos/watched/Watched";
import { CradleShort, CRADLE_FRAMES } from "./videos/cradle/Cradle";
import { ButtonShort, BUTTON_FRAMES } from "./videos/button/Button";
import { PapercutShort, PAPERCUT_FRAMES } from "./videos/papercut/Papercut";
import { WaffleShort, WAFFLE_FRAMES } from "./videos/waffle/Waffle";
import { ShoutShort, SHOUT_FRAMES } from "./videos/shout/Shout";
import { YoutooShort, YOUTOO_FRAMES } from "./videos/youtoo/Youtoo";
import { HuhShort, HUH_FRAMES } from "./videos/huh/Huh";
import { FridgeShort, FRIDGE_FRAMES } from "./videos/fridge/Fridge";
import { TrainShort, TRAIN_FRAMES } from "./videos/train/Train";
import { ShockShort, SHOCK_FRAMES } from "./videos/shock/Shock";
import { SnowShort, SNOW_FRAMES } from "./videos/snow/Snow";
import { RainbowShort, RAINBOW_FRAMES } from "./videos/rainbow/Rainbow";
import { WaterShort, WATER_FRAMES } from "./videos/water/Water";
import { BdayShort, BDAY_FRAMES } from "./videos/bday/Bday";
import { CardsShort, CARDS_FRAMES } from "./videos/cards/Cards";
import { RideShort, RIDE_FRAMES } from "./videos/ride/Ride";
import { BoltShort, BOLT_FRAMES } from "./videos/bolt/Bolt";
import { CrowShort, CROW_FRAMES } from "./videos/crow/Crow";
import { SlothShort, SLOTH_FRAMES } from "./videos/sloth/Sloth";
import { SharkShort, SHARK_FRAMES } from "./videos/shark/Shark";
import { VenusShort, VENUS_FRAMES } from "./videos/venus/Venus";
import { SunoffShort, SUNOFF_FRAMES } from "./videos/sunoff/Sunoff";
import { HoneyShort, HONEY_FRAMES } from "./videos/honey/Honey";
import { CubeShort, CUBE_FRAMES } from "./videos/cube/Cube";
import { CloudShort, CLOUD_FRAMES } from "./videos/cloud/Cloud";
import { FoldShort, FOLD_FRAMES } from "./videos/fold/Fold";
import { HatShort, HAT_FRAMES } from "./videos/hat/Hat";
import { SkyShort, SKY_FRAMES } from "./videos/sky/Sky";
import { TwinShort, TWIN_FRAMES } from "./videos/twin/Twin";
import { ToastShort, TOAST_FRAMES } from "./videos/toast/Toast";
import { PillowShort, PILLOW_FRAMES } from "./videos/pillow/Pillow";
import { UmmShort, UMM_FRAMES } from "./videos/umm/Umm";
import { CliffShort, CLIFF_FRAMES } from "./videos/cliff/Cliff";
import { ClockShort, CLOCK_FRAMES } from "./videos/clock/Clock";
import { PigeonShort, PIGEON_FRAMES } from "./videos/pigeon/Pigeon";
import { PhotoShort, PHOTO_FRAMES } from "./videos/photo/Photo";
import { CheeseShort, CHEESE_FRAMES } from "./videos/cheese/Cheese";
import { EscalatorShort, ESCALATOR_FRAMES } from "./videos/escalator/Escalator";
import { LostShort, LOST_FRAMES } from "./videos/lost/Lost";
import { CuteShort, CUTE_FRAMES } from "./videos/cute/Cute";
import { Box } from "./test/Box";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

      <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Box" component={Box} durationInFrames={30} fps={30} width={1080} height={1920} />
      <Composition id="ScorchieShort" component={ScorchieShort} durationInFrames={SCORCHIE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GimliShort" component={GimliShort} durationInFrames={GIMLI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ApolloShort" component={ApolloShort} durationInFrames={APOLLO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="MinersShort" component={MinersShort} durationInFrames={MINERS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EmuShort" component={EmuShort} durationInFrames={EMU_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BurpShort" component={BurpShort} durationInFrames={BURP_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="OuchShort" component={OuchShort} durationInFrames={OUCH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TickleShort" component={TickleShort} durationInFrames={TICKLE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SneezeShort" component={SneezeShort} durationInFrames={SNEEZE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HiccupShort" component={HiccupShort} durationInFrames={HICCUP_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="VoiceShort" component={VoiceShort} durationInFrames={VOICE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="JerkShort" component={JerkShort} durationInFrames={JERK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WrinkleShort" component={WrinkleShort} durationInFrames={WRINKLE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GooseShort" component={GooseShort} durationInFrames={GOOSE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FreezeShort" component={FreezeShort} durationInFrames={FREEZE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GrowlShort" component={GrowlShort} durationInFrames={GROWL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FunnyShort" component={FunnyShort} durationInFrames={FUNNY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="KnuckleShort" component={KnuckleShort} durationInFrames={KNUCKLE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EarShort" component={EarShort} durationInFrames={EAR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="OnionShort" component={OnionShort} durationInFrames={ONION_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AsleepShort" component={AsleepShort} durationInFrames={ASLEEP_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DoorShort" component={DoorShort} durationInFrames={DOOR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HeadrushShort" component={HeadrushShort} durationInFrames={HEADRUSH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DizzyShort" component={DizzyShort} durationInFrames={DIZZY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="YawnShort" component={YawnShort} durationInFrames={YAWN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FloatersShort" component={FloatersShort} durationInFrames={FLOATERS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BlushShort" component={BlushShort} durationInFrames={BLUSH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="NoseShort" component={NoseShort} durationInFrames={NOSE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ChiliShort" component={ChiliShort} durationInFrames={CHILI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HangryShort" component={HangryShort} durationInFrames={HANGRY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ShowerShort" component={ShowerShort} durationInFrames={SHOWER_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DejaShort" component={DejaShort} durationInFrames={DEJA_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ButterflyShort" component={ButterflyShort} durationInFrames={BUTTERFLY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="NostrilShort" component={NostrilShort} durationInFrames={NOSTRIL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WeightShort" component={WeightShort} durationInFrames={WEIGHT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FingerShort" component={FingerShort} durationInFrames={FINGER_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BlindShort" component={BlindShort} durationInFrames={BLIND_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HumShort" component={HumShort} durationInFrames={HUM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SwallowShort" component={SwallowShort} durationInFrames={SWALLOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EigengrauShort" component={EigengrauShort} durationInFrames={EIGENGRAU_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TallShort" component={TallShort} durationInFrames={TALL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RulerShort" component={RulerShort} durationInFrames={RULER_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TwoNoseShort" component={TwoNoseShort} durationInFrames={TWONOSE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GhostShort" component={GhostShort} durationInFrames={GHOST_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RumbleShort" component={RumbleShort} durationInFrames={RUMBLE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FloatShort" component={FloatShort} durationInFrames={FLOAT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="MirrorShort" component={MirrorShort} durationInFrames={MIRROR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SpareShort" component={SpareShort} durationInFrames={SPARE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SmellShort" component={SmellShort} durationInFrames={SMELL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SixShort" component={SixShort} durationInFrames={SIX_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GlowShort" component={GlowShort} durationInFrames={GLOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EarwormShort" component={EarwormShort} durationInFrames={EARWORM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BuzzShort" component={BuzzShort} durationInFrames={BUZZ_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="NameShort" component={NameShort} durationInFrames={NAME_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="AlarmShort" component={AlarmShort} durationInFrames={ALARM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ItchShort" component={ItchShort} durationInFrames={ITCH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="StareShort" component={StareShort} durationInFrames={STARE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ChillsShort" component={ChillsShort} durationInFrames={CHILLS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BlinkShort" component={BlinkShort} durationInFrames={BLINK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RightEarShort" component={RightEarShort} durationInFrames={RIGHTEAR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="StomachShort" component={StomachShort} durationInFrames={STOMACH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BabyMemShort" component={BabyMemShort} durationInFrames={BABYMEM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="UpsideShort" component={UpsideShort} durationInFrames={UPSIDE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BonesShort" component={BonesShort} durationInFrames={BONES_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PastShort" component={PastShort} durationInFrames={PAST_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DreamsShort" component={DreamsShort} durationInFrames={DREAMS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HotelShort" component={HotelShort} durationInFrames={HOTEL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BrainfuelShort" component={BrainfuelShort} durationInFrames={BRAINFUEL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EarsShort" component={EarsShort} durationInFrames={EARS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BrainwashShort" component={BrainwashShort} durationInFrames={BRAINWASH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PlanefoodShort" component={PlanefoodShort} durationInFrames={PLANEFOOD_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="MosquitoShort" component={MosquitoShort} durationInFrames={MOSQUITO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="LaughShort" component={LaughShort} durationInFrames={LAUGH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FearsmellShort" component={FearsmellShort} durationInFrames={FEARSMELL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EyetwitchShort" component={EyetwitchShort} durationInFrames={EYETWITCH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="LemonShort" component={LemonShort} durationInFrames={LEMON_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PitbullShort" component={PitbullShort} durationInFrames={PITBULL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="StepShort" component={StepShort} durationInFrames={STEP_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TongueShort" component={TongueShort} durationInFrames={TONGUE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TripbackShort" component={TripbackShort} durationInFrames={TRIPBACK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HappytearsShort" component={HappytearsShort} durationInFrames={HAPPYTEARS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CallnameShort" component={CallnameShort} durationInFrames={CALLNAME_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SlowtimeShort" component={SlowtimeShort} durationInFrames={SLOWTIME_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RainsmellShort" component={RainsmellShort} durationInFrames={RAINSMELL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FaceseeShort" component={FaceseeShort} durationInFrames={FACESEE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BlocksShort" component={BlocksShort} durationInFrames={BLOCKS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EggShort" component={EggShort} durationInFrames={EGG_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ParkingShort" component={ParkingShort} durationInFrames={PARKING_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="QueueShort" component={QueueShort} durationInFrames={QUEUE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="MoonShort" component={MoonShort} durationInFrames={MOON_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SandwichShort" component={SandwichShort} durationInFrames={SANDWICH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="KeysShort" component={KeysShort} durationInFrames={KEYS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="MintShort" component={MintShort} durationInFrames={MINT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CringeShort" component={CringeShort} durationInFrames={CRINGE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CrunchShort" component={CrunchShort} durationInFrames={CRUNCH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PetvoiceShort" component={PetvoiceShort} durationInFrames={PETVOICE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ElevenShort" component={ElevenShort} durationInFrames={ELEVEN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BuiltShort" component={BuiltShort} durationInFrames={BUILT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="LeftShort" component={LeftShort} durationInFrames={LEFT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BassShort" component={BassShort} durationInFrames={BASS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DessertShort" component={DessertShort} durationInFrames={DESSERT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WatchedShort" component={WatchedShort} durationInFrames={WATCHED_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CradleShort" component={CradleShort} durationInFrames={CRADLE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ButtonShort" component={ButtonShort} durationInFrames={BUTTON_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PapercutShort" component={PapercutShort} durationInFrames={PAPERCUT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WaffleShort" component={WaffleShort} durationInFrames={WAFFLE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ShoutShort" component={ShoutShort} durationInFrames={SHOUT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HuhShort" component={HuhShort} durationInFrames={HUH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FridgeShort" component={FridgeShort} durationInFrames={FRIDGE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TrainShort" component={TrainShort} durationInFrames={TRAIN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ShockShort" component={ShockShort} durationInFrames={SHOCK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SnowShort" component={SnowShort} durationInFrames={SNOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RainbowShort" component={RainbowShort} durationInFrames={RAINBOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WaterShort" component={WaterShort} durationInFrames={WATER_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BdayShort" component={BdayShort} durationInFrames={BDAY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CardsShort" component={CardsShort} durationInFrames={CARDS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RideShort" component={RideShort} durationInFrames={RIDE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BoltShort" component={BoltShort} durationInFrames={BOLT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CrowShort" component={CrowShort} durationInFrames={CROW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SlothShort" component={SlothShort} durationInFrames={SLOTH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SharkShort" component={SharkShort} durationInFrames={SHARK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="VenusShort" component={VenusShort} durationInFrames={VENUS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SunoffShort" component={SunoffShort} durationInFrames={SUNOFF_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HoneyShort" component={HoneyShort} durationInFrames={HONEY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CubeShort" component={CubeShort} durationInFrames={CUBE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CloudShort" component={CloudShort} durationInFrames={CLOUD_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="FoldShort" component={FoldShort} durationInFrames={FOLD_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="HatShort" component={HatShort} durationInFrames={HAT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SkyShort" component={SkyShort} durationInFrames={SKY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TwinShort" component={TwinShort} durationInFrames={TWIN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ToastShort" component={ToastShort} durationInFrames={TOAST_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PillowShort" component={PillowShort} durationInFrames={PILLOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="YoutooShort" component={YoutooShort} durationInFrames={YOUTOO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="UmmShort" component={UmmShort} durationInFrames={UMM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CliffShort" component={CliffShort} durationInFrames={CLIFF_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ClockShort" component={ClockShort} durationInFrames={CLOCK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PigeonShort" component={PigeonShort} durationInFrames={PIGEON_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="PhotoShort" component={PhotoShort} durationInFrames={PHOTO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CheeseShort" component={CheeseShort} durationInFrames={CHEESE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EscalatorShort" component={EscalatorShort} durationInFrames={ESCALATOR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="LostShort" component={LostShort} durationInFrames={LOST_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CuteShort" component={CuteShort} durationInFrames={CUTE_FRAMES} fps={30} width={1080} height={1920} />
    </>
  );
};
