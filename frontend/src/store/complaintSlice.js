import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const processPrompt = createAsyncThunk(
  'complaint/processPrompt',
  async ({ prompt, file }, { getState }) => {
    const state = getState().complaint;
    
    const formData = new FormData();
    formData.append('prompt', prompt || '');
    if (file) {
      formData.append('file', file);
    }
    formData.append('current_data', JSON.stringify(state.formData));

    const response = await fetch('http://localhost:8000/api/complaint/process', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to process complaint request');
    }

    return await response.json();
  }
);

const initialState = {
  formData: {
    // Customer Info
    customerName: '',
    complaintSource: '',
    // Product Info
    productName: '',
    productStrength: '',
    batchNumber: '',
    quantityAffected: '',
    manufacturingDate: '',
    expiryDate: '',
    // Complaint Info
    complaintType: '',
    complaintDate: '',
    complaintDescription: '',
  },
  riskAssessment: {
    severity: 'Pending',
    riskLevel: 'Pending',
    recommendedAction: 'Awaiting AI input...',
    replacementRequired: 'No',
    regulatoryNotification: 'No',
    customerImpact: 'Low',
    overallRiskScore: '0/10',
  },
  chatHistory: [
    { sender: 'ai', text: 'Hello! I am your AI Copilot. Describe the customer complaint or upload a document to auto-populate the form.' }
  ],
  loading: false,
  loadingType: null,
  error: null,
};

const complaintSlice = createSlice({
  name: 'complaint',
  initialState,
  reducers: {
    resetComplaint: (state) => {
      state.formData = initialState.formData;
      state.riskAssessment = initialState.riskAssessment;
      state.chatHistory = initialState.chatHistory;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(processPrompt.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        if (action.meta.arg.prompt) {
          state.loadingType = 'prompt';
          state.chatHistory.push({ sender: 'user', text: action.meta.arg.prompt });
        } else if (action.meta.arg.file) {
          state.loadingType = 'file';
          state.chatHistory.push({ sender: 'user', text: `Uploaded document: ${action.meta.arg.file.name}` });
        }
      })
      .addCase(processPrompt.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingType = null;
        if (action.payload.formData) {
          state.formData = { ...state.formData, ...action.payload.formData };
        }
        if (action.payload.riskAssessment) {
          state.riskAssessment = action.payload.riskAssessment;
        }
        if (action.payload.reply) {
          state.chatHistory.push({ sender: 'ai', text: action.payload.reply });
        }
      })
      .addCase(processPrompt.rejected, (state, action) => {
        state.loading = false;
        state.loadingType = null;
        state.error = action.error.message;
        state.chatHistory.push({ sender: 'ai', text: 'Sorry, I encountered an error processing that request.' });
      });
  },
});

export const { resetComplaint } = complaintSlice.actions;
export default complaintSlice.reducer;
