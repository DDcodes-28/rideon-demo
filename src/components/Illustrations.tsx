import React, {useState} from 'react';
import {CarFront} from 'lucide-react';

interface CarImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const CarImage: React.FC<CarImageProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDF3FC] to-[#DCE8FB] text-[#1449A8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-10 h-10 mb-1.5 opacity-80" />
        <span className="text-xs font-medium text-[#0C2142]/75 px-3 text-center">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const ForgotPasswordIllustration: React.FC = () => (
  <svg
    viewBox="0 0 360 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[340px] h-auto"
    aria-hidden="true"
  >
    {/* Soft circular halo */}
    <circle cx="176" cy="148" r="108" fill="#DCEAFF" />
    {/* Background botanical leaves */}
    <path
      d="M52 248C46 218 32 206 16 202C20 226 32 242 52 248Z"
      fill="#A8C7F5"
    />
    <path
      d="M66 248C66 214 58 192 42 180C40 208 48 232 66 248Z"
      fill="#8CB5F0"
    />
    <path
      d="M286 248C294 218 312 204 330 198C324 224 310 242 286 248Z"
      fill="#A8C7F5"
    />
    <path
      d="M270 248C272 214 282 192 298 180C298 208 288 232 270 248Z"
      fill="#8CB5F0"
    />
    {/* Floating envelope */}
    <g transform="rotate(-10 142 74)">
      <rect
        x="110"
        y="52"
        width="64"
        height="44"
        rx="4"
        fill="#FFFFFF"
        stroke="#C5D8F6"
        strokeWidth="2"
      />
      <path
        d="M112 55L142 78L172 55"
        stroke="#B0C9F2"
        strokeWidth="2"
        fill="none"
      />
    </g>
    {/* Floating document card */}
    <rect
      x="252"
      y="108"
      width="48"
      height="66"
      rx="4"
      fill="#FFFFFF"
      stroke="#D5E3F9"
      strokeWidth="1.5"
    />
    <path
      d="M261 124H291M261 135H291M261 146H282"
      stroke="#DCE8FB"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Floating picture card */}
    <g transform="rotate(14 212 106)">
      <rect x="190" y="90" width="44" height="36" rx="4" fill="#FFFFFF" />
      <rect x="194" y="94" width="36" height="28" rx="2" fill="#4E83F1" />
      <circle cx="204" cy="103" r="3" fill="#DDEAFF" />
      <path d="M194 122L208 109L217 117L222 112L230 122H194Z" fill="#2155CC" />
    </g>
    {/* Blue shield with padlock */}
    <path
      d="M236 122L264 132V156C264 176 250 192 236 198C222 192 208 176 208 156V132L236 122Z"
      fill="#1E62EC"
    />
    <path
      d="M236 128L258 136V155C258 171 247 185 236 190V128Z"
      fill="#387BFF"
    />
    <rect x="225" y="156" width="22" height="17" rx="3" fill="#C9E3FF" />
    <path
      d="M229 156V150C229 146.1 232.1 143 236 143C239.9 143 243 146.1 243 150V156"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <circle cx="236" cy="164.5" r="2.2" fill="#1E62EC" />
    {/* Character body */}
    <path
      d="M78 248C78 206 100 178 132 178H166C184 178 198 190 202 208L206 248H78Z"
      fill="#3B6AD6"
    />
    {/* Sweater pattern accents */}
    <path
      d="M106 200L112 206L108 212M126 196L134 202L130 209M154 202L160 208M96 226L102 232"
      stroke="#7AA2F2"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Neck & head */}
    <rect x="130" y="152" width="16" height="28" rx="6" fill="#FFBC96" />
    <ellipse cx="137" cy="134" rx="22" ry="26" fill="#FFCBA8" />
    {/* Hair */}
    <path
      d="M114 134C110 112 124 98 142 100C156 102 162 112 158 122C150 116 135 117 125 126C122 129 120 138 119 144C115 142 114 138 114 134Z"
      fill="#182235"
    />
    {/* Glasses */}
    <circle cx="141" cy="134" r="6.5" stroke="#2D3748" strokeWidth="1.8" />
    <circle cx="155" cy="134" r="6" stroke="#2D3748" strokeWidth="1.8" />
    <path d="M147.5 134H149" stroke="#2D3748" strokeWidth="1.8" />
    {/* Smile */}
    <path
      d="M142 146C145 148.5 149 148.5 151 146"
      stroke="#C97C5D"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Hand typing */}
    <path
      d="M100 248C108 232 136 224 166 232L168 242L108 248H100Z"
      fill="#FFBC96"
    />
    {/* Laptop */}
    <path d="M158 186H236L222 248H144L158 186Z" fill="#0F1F3A" />
    <circle cx="192" cy="217" r="5" fill="#FFFFFF" />
    {/* Desk line */}
    <path d="M36 248H318" stroke="#A7C4F0" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const ResetPasswordIllustration: React.FC = () => (
  <svg
    viewBox="0 0 380 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[360px] h-auto"
    aria-hidden="true"
  >
    {/* Ground shadow bar */}
    <rect x="26" y="268" width="332" height="10" rx="5" fill="#E3EFFD" />
    {/* Giant stylized key */}
    <g transform="rotate(8 190 128)">
      {/* Key teeth */}
      <path
        d="M36 106H226V134H106V162H84V146H68V166H36V106Z"
        fill="#82B0E6"
      />
      <path
        d="M42 112H220V128H100V156H88V140H64V160H42V112Z"
        fill="#99C2F0"
      />
      {/* Key bow / ring */}
      <circle
        cx="268"
        cy="120"
        r="54"
        fill="#5F97DE"
        stroke="#4F86D1"
        strokeWidth="4"
      />
      <ellipse cx="268" cy="120" rx="28" ry="30" fill="#FFFFFF" />
    </g>
    {/* Person 1 (left, blue shirt, navy pants) */}
    <g>
      <circle cx="116" cy="136" r="10" fill="#FFD5CB" />
      <path
        d="M111 128C115 123 124 126 124 134C120 132 116 131 112 136C110 134 109 131 111 128Z"
        fill="#15284B"
      />
      {/* Raised arms holding key */}
      <path d="M98 156L84 118" stroke="#9FC3EE" strokeWidth="9" strokeLinecap="round" />
      <path d="M126 158L130 130" stroke="#9FC3EE" strokeWidth="9" strokeLinecap="round" />
      {/* Torso */}
      <path d="M94 152H128L124 202H98L94 152Z" fill="#77A7DF" />
      {/* Legs */}
      <path d="M98 202L96 268H108L114 218L120 268H132L124 202H98Z" fill="#183059" />
    </g>
    {/* Person 2 (center, woman in skirt) */}
    <g>
      <circle cx="182" cy="144" r="9.5" fill="#FFD5CB" />
      <path
        d="M174 138C172 146 168 150 162 152C168 154 176 156 184 152C190 148 192 140 186 134C181 131 176 133 174 138Z"
        fill="#132544"
      />
      {/* Arms holding key */}
      <path d="M170 162L152 134" stroke="#FFD5CB" strokeWidth="6" strokeLinecap="round" />
      <path d="M196 162L214 136" stroke="#FFD5CB" strokeWidth="6" strokeLinecap="round" />
      {/* Blouse */}
      <path d="M170 156H196L200 186H166L170 156Z" fill="#E3EEFC" />
      {/* Skirt */}
      <path d="M166 186H200L212 226H158L166 186Z" fill="#183059" />
      {/* Legs */}
      <path d="M174 226L164 268" stroke="#FFD5CB" strokeWidth="6" strokeLinecap="round" />
      <path d="M194 226L200 268" stroke="#FFD5CB" strokeWidth="6" strokeLinecap="round" />
    </g>
    {/* Person 3 (right, holding key ring) */}
    <g>
      <circle cx="318" cy="152" r="9.5" fill="#FFD5CB" />
      <path
        d="M312 144C316 140 326 142 328 150C323 148 318 148 314 154L312 144Z"
        fill="#15284B"
      />
      {/* Arm holding ring */}
      <path d="M314 172L294 174" stroke="#D5E5FA" strokeWidth="8" strokeLinecap="round" />
      {/* Torso */}
      <path d="M310 166H334L336 206H310L310 166Z" fill="#CFE1F8" />
      {/* Legs */}
      <path d="M310 206L302 268H314L322 222L326 268H336L336 206H310Z" fill="#183059" />
    </g>
  </svg>
);
