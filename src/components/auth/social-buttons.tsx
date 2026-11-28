// Google and Apple sign-in buttons shown under the auth forms.
import { FaApple, FaGoogle } from "react-icons/fa";

const socialButtons = [
  { label: "Sign in with Google", icon: FaGoogle },
  { label: "Sign in with Apple", icon: FaApple },
];

export function SocialButtons() {
  return (
    <div className="flex gap-3">
      {socialButtons.map((item) => (
        <button
          key={item.label}
          type="button"
          className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#D9D9D9] text-xs font-medium text-black hover:bg-gray-50"
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </button>
      ))}
    </div>
  );
}
