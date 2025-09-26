'use server';

import { z } from 'zod';
import {
  generateRealisticProfile,
  GenerateRealisticProfileInput,
  GenerateRealisticProfileOutput,
} from '@/ai/flows/generate-realistic-profile';
import {
  generateDiverseAvatars,
  GenerateDiverseAvatarsInput,
  GenerateDiverseAvatarsOutput,
} from '@/ai/flows/generate-diverse-avatars';
import {
  simulateSocialMediaContent,
  SimulateSocialMediaContentInput,
  SimulateSocialMediaContentOutput,
} from '@/ai/flows/simulate-social-media-content';
import {
  analyzeAccountAuthenticity,
  AnalyzeAccountAuthenticityInput,
  AnalyzeAccountAuthenticityOutput,
} from '@/ai/flows/analyze-account-authenticity';

// Profile Generation Action
const ProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  bio: z.string().min(10, 'Bio must be at least 10 characters.'),
  interests: z.string().min(3, 'Interests must be at least 3 characters.'),
});

export type ProfileState = {
  message?: string | null;
  data?: GenerateRealisticProfileOutput;
  errors?: {
    name?: string[];
    bio?: string[];
    interests?: string[];
  };
};

export async function createProfile(
  prevState: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const validatedFields = ProfileSchema.safeParse({
    name: formData.get('name'),
    bio: formData.get('bio'),
    interests: formData.get('interests'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Failed to create profile.',
    };
  }

  try {
    const result = await generateRealisticProfile(
      validatedFields.data as GenerateRealisticProfileInput
    );
    return { data: result, message: 'Profile generated successfully.' };
  } catch (error) {
    console.error(error);
    return { message: 'AI generation failed. Please try again.' };
  }
}

// Avatar Generation Action
const AvatarSchema = z.object({
  prompt: z.string().min(10, 'Prompt must be at least 10 characters.'),
});

export type AvatarState = {
  message?: string | null;
  data?: GenerateDiverseAvatarsOutput;
  errors?: {
    prompt?: string[];
  };
};

export async function createAvatar(
  prevState: AvatarState,
  formData: FormData
): Promise<AvatarState> {
  const validatedFields = AvatarSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid prompt. Failed to generate avatar.',
    };
  }

  try {
    const result = await generateDiverseAvatars(
      validatedFields.data as GenerateDiverseAvatarsInput
    );
    return { data: result, message: 'Avatar generated successfully.' };
  } catch (error) {
    console.error(error);
    return { message: 'AI generation failed. Please try again.' };
  }
}

// Content Simulation Action
const ContentSchema = z.object({
  accountProfile: z.string().min(10, 'Profile description must be at least 10 characters.'),
  contentTopic: z.string().min(3, 'Content topic must be at least 3 characters.'),
});

export type ContentState = {
  message?: string | null;
  data?: SimulateSocialMediaContentOutput;
  errors?: {
    accountProfile?: string[];
    contentTopic?: string[];
  };
};

export async function simulateContent(
  prevState: ContentState,
  formData: FormData
): Promise<ContentState> {
  const validatedFields = ContentSchema.safeParse({
    accountProfile: formData.get('accountProfile'),
    contentTopic: formData.get('contentTopic'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Failed to simulate content.',
    };
  }

  try {
    const result = await simulateSocialMediaContent(
      validatedFields.data as SimulateSocialMediaContentInput
    );
    return { data: result, message: 'Content simulated successfully.' };
  } catch (error) {
    console.error(error);
    return { message: 'AI generation failed. Please try again.' };
  }
}

// Authenticity Analysis Action
const AnalysisSchema = z.object({
    profileDetails: z.string().min(20, 'Profile details must be at least 20 characters.'),
    behavioralPatterns: z.string().min(20, 'Behavioral patterns must be at least 20 characters.'),
});

export type AnalysisState = {
    message?: string | null;
    data?: AnalyzeAccountAuthenticityOutput;
    errors?: {
        profileDetails?: string[];
        behavioralPatterns?: string[];
    };
};

export async function analyzeAuthenticity(
    prevState: AnalysisState,
    formData: FormData
): Promise<AnalysisState> {
    const validatedFields = AnalysisSchema.safeParse({
        profileDetails: formData.get('profileDetails'),
        behavioralPatterns: formData.get('behavioralPatterns'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Invalid fields. Failed to run analysis.',
        };
    }

    try {
        const result = await analyzeAccountAuthenticity(
            validatedFields.data as AnalyzeAccountAuthenticityInput
        );
        return { data: result, message: 'Analysis completed successfully.' };
    } catch (error) {
        console.error(error);
        return { message: 'AI analysis failed. Please try again.' };
    }
}
