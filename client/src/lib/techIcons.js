import {
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiTailwindcss, SiFlutter, SiKotlin,
  SiSwift, SiFirebase, SiPython, SiTensorflow, SiPytorch, SiOpencv, SiPandas, SiRaspberrypi, SiEspressif,
  SiMqtt, SiLangchain, SiApachespark, SiAndroid,
} from "react-icons/si";
import { LuSparkles, LuChartColumn, LuDatabase, LuCloud, LuCode, LuGlobe, LuWorkflow, LuQrCode, LuKeyRound, LuCpu } from "react-icons/lu";

/* Logo + brand colour for each tool named in the services data */
export const techMap = {
  React: [SiReact, "#61DAFB"],
  "React Native": [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, "#888888"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  Express: [SiExpress, "#888888"],
  MongoDB: [SiMongodb, "#47A248"],
  MySQL: [SiMysql, "#4479A1"],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  Flutter: [SiFlutter, "#02569B"],
  Kotlin: [SiKotlin, "#7F52FF"],
  Swift: [SiSwift, "#F05138"],
  Firebase: [SiFirebase, "#FFCA28"],
  Python: [SiPython, "#3776AB"],
  TensorFlow: [SiTensorflow, "#FF6F00"],
  PyTorch: [SiPytorch, "#EE4C2C"],
  OpenCV: [SiOpencv, "#5C3EE8"],
  Pandas: [SiPandas, "#150458"],
  "Raspberry Pi": [SiRaspberrypi, "#A22846"],
  ESP32: [SiEspressif, "#E7352C"],
  MQTT: [SiMqtt, "#660066"],
  LangChain: [SiLangchain, "#1C3C3C"],
  Spark: [SiApachespark, "#E25A1C"],
  OpenAI: [LuSparkles, "#10a37f"],
  Android: [SiAndroid, "#3DDC84"],
  "Web app": [LuGlobe, "#12b0e6"],
  "Web panel": [LuGlobe, "#12b0e6"],
  "REST API": [LuWorkflow, "#12b0e6"],
  QR: [LuQrCode, "#12b0e6"],
  OTP: [LuKeyRound, "#12b0e6"],
  IoT: [LuCpu, "#12b0e6"],
  "Power BI": [LuChartColumn, "#F2C811"],
  SQL: [LuDatabase, "#4479A1"],
  Azure: [LuCloud, "#0078D4"],
};

export const techColor = (name) => (techMap[name] ?? [LuCode, "#12b0e6"])[1];

