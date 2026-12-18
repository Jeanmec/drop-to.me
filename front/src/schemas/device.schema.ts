import { z } from "zod";
import { DeviceKind } from "@/types/device.t";

const MAX_DEVICE_LABEL_LENGTH = 40;

const deviceLabelSchema = z.string().max(MAX_DEVICE_LABEL_LENGTH);

export const deviceSchema = z.object({
  name: deviceLabelSchema,
  browser: deviceLabelSchema,
  system: deviceLabelSchema,
  kind: z.nativeEnum(DeviceKind).catch(DeviceKind.COMPUTER),
});

export type TDevice = z.infer<typeof deviceSchema>;
