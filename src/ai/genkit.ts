import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI({apiKey: 'AIzaSyCl2U4AC1ZvpiNTpPnLtVXW_h5etYfFisw'})],
  model: 'googleai/gemini-2.0-flash',
});
