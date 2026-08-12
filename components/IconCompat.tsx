import type { ComponentType, SVGProps } from "react";
import { AiFillThunderbolt as RawAiFillThunderbolt } from "react-icons/ai";
import { FaRegFolder as RawFaRegFolder } from "react-icons/fa";
import { FaXTwitter as RawFaXTwitter } from "react-icons/fa6";
import { MdOutlineClose as RawMdOutlineClose } from "react-icons/md";
import { RxOpenInNewWindow as RawRxOpenInNewWindow } from "react-icons/rx";
import {
  SlSocialFacebook as RawSlSocialFacebook,
  SlSocialInstagram as RawSlSocialInstagram,
  SlSocialLinkedin as RawSlSocialLinkedin,
  SlSocialYoutube as RawSlSocialYoutube,
} from "react-icons/sl";
import { TbBrandGithub as RawTbBrandGithub } from "react-icons/tb";
import { TiArrowForward as RawTiArrowForward } from "react-icons/ti";

type IconProps = SVGProps<SVGSVGElement>;
type IconComponent = ComponentType<IconProps>;

export const AiFillThunderbolt = RawAiFillThunderbolt as unknown as IconComponent;
export const FaRegFolder = RawFaRegFolder as unknown as IconComponent;
export const FaXTwitter = RawFaXTwitter as unknown as IconComponent;
export const MdOutlineClose = RawMdOutlineClose as unknown as IconComponent;
export const RxOpenInNewWindow = RawRxOpenInNewWindow as unknown as IconComponent;
export const SlSocialFacebook = RawSlSocialFacebook as unknown as IconComponent;
export const SlSocialInstagram = RawSlSocialInstagram as unknown as IconComponent;
export const SlSocialLinkedin = RawSlSocialLinkedin as unknown as IconComponent;
export const SlSocialYoutube = RawSlSocialYoutube as unknown as IconComponent;
export const TbBrandGithub = RawTbBrandGithub as unknown as IconComponent;
export const TiArrowForward = RawTiArrowForward as unknown as IconComponent;