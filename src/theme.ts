export interface Colors {
  ink: string;
  muted: string;
  purple: string;
  primary: string;
  onPrimary: string;
  purpleSoft: string;
  coral: string;
  mint: string;
  cream: string;
  surface: string;
  line: string;
  pegi: string;
  errorSoft: string;
  error: string;
}

/** Red and navy theme. Every text and background pair has a contrast of at least 4.5:1 (Story_029). */
export const lightColors: Colors = {
  ink: '#14172B',
  muted: '#555A80',
  purple: '#C8102E',
  primary: '#C8102E',
  onPrimary: '#FFFFFF',
  purpleSoft: '#E8EBFA',
  coral: '#D9482B',
  mint: '#DCE8FF',
  cream: '#F4F5FB',
  surface: '#FFFFFF',
  line: '#DDE0F0',
  pegi: '#FFE3E6',
  errorSoft: '#FDE2E8',
  error: '#B3152F',
};

export const darkColors: Colors = {
  ink: '#F5F3FF',
  muted: '#B4B9E0',
  purple: '#FF6B7A',
  primary: '#D91E36',
  onPrimary: '#FFFFFF',
  purpleSoft: '#1F2547',
  coral: '#FF7A6B',
  mint: '#12274D',
  cream: '#0B0C1A',
  surface: '#151A33',
  line: '#2E3157',
  pegi: '#3A1B22',
  errorSoft: '#4A1A24',
  error: '#FF9AA5',
};
