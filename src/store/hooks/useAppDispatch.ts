// src/store/hooks/useAppDispatch.ts
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';

// Typed version of useDispatch hook
export const useAppDispatch = () => useDispatch<AppDispatch>();