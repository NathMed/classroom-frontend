import { MOCK_SUBJECTS } from "../constant/mock-data";

export const dataProvider = {
  getList: async ({ resource }) => {
    if (resource !== 'subjects') {
      return {
        data: [], 
        total: 0
      };
    }

    return {
      data: MOCK_SUBJECTS,
      total: MOCK_SUBJECTS.length
    }
  },

  getOne: async () => { throw new Error('This function is not present in mock'); },
  create: async () => { throw new Error('This function is not present in mock'); },
  update: async () => { throw new Error('This function is not present in mock'); },
  deleteOne: async () => { throw new Error('This function is not present in mock'); },

  getApiUrl: () => '',
}