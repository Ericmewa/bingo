// // import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// // export const checklistApi = createApi({
// //   reducerPath: "checklistApi",
// //   baseQuery: fetchBaseQuery({
// //     baseUrl: "http://localhost:5000/api",

// //     prepareHeaders: (headers, { getState }) => {
// //       const token = getState().auth.token;
// //       if (token) headers.set("authorization", `Bearer ${token}`);
// //       return headers;
// //     },
// //   }),
// //   tagTypes: ["Checklist"],

// //   endpoints: (builder) => ({
// //     createChecklist: builder.mutation({
// //       query: (data) => ({
// //         url: "/checklist",
// //         method: "POST",
// //         body: data,
// //       }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //     getChecklistById: builder.query({
// //       query: (id) => `/checklist/id/${id}`,
// //       providesTags: ["Checklist"],
// //     }),

// //     getChecklistByDclNo: builder.query({
// //       query: (dclNo) => `/checklist/dcl/${dclNo}`,
// //       providesTags: ["Checklist"],
// //     }),

// //     getChecklists: builder.query({
// //       query: () => "/checklist",
// //     providesTags: (result, error, id) => [{ type: "Checklist", id }],
// //     }),

// //     providesTags: (result, error, id) => [{ type: "Checklist", id }],
// //     // update checklist

// //     // ✅ Update checklist mutation
// //     updateChecklist: builder.mutation({
// //       query: ({ checklistId, ...patch }) => ({
// //         url: `/checklists/${checklistId}`,
// //         method: "PATCH",
// //         body: patch,
// //       }),
// //       invalidatesTags: (result, error, { checklistId }) => [
// //         { type: "Checklist", id: checklistId },
// //         { type: "Checklist", id: "LIST" },
// //       ],
// //     }),

// //     // Mutation to update documents, status, and assignment flags
// //     updateChecklistStatus: builder.mutation({
// //       query: ({ checklistId, ...payload }) => ({
// //         url: `/checklist/${checklistId}/checklist-status`,
// //         method: "PATCH",
// //         body: payload,
// //       }),

// //       invalidatesTags: (result, error, { checklistId }) => [
// //         { type: "Checklist", id: checklistId },
// //         "Checklist",
// //       ],
// //     }),

// //     submitRmChecklist: builder.mutation({
// //       query: (payload) => ({
// //         url: "/checklist/rm-submit",
// //         method: "PATCH",
// //         body: payload,
// //       }),

// //       invalidatesTags: ["Checklist"],

// //        createCoCreatorChecklist: builder.mutation({
// //       query: (data) => ({
// //         url: "cocreatorChecklist",
// //         method: "POST",
// //         body: data,
// //       }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //      getAllCoCreatorChecklists: builder.query({
// //       query: () => "cocreatorChecklist",
// //       providesTags: ["Checklist"],
// //     }),

// //     uploadDocuments: builder.mutation({
// //       query: ({ id, documents }) => ({
// //         url: `/checklist/${id}/upload`,
// //         method: "PUT",
// //         body: { documents },
// //       }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //     deferDocument: builder.mutation({
// //       query: ({ id, docIndex, reason }) => ({
// //         url: `/checklist/${id}/defer`,
// //         method: "PUT",
// //         body: { docIndex, reason },
// //       }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //     coCreateReview: builder.mutation({
// //       query: (id) => ({
// //         url: `/checklist/${id}/co-create`,
// //         method: "PUT",
// //       }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //     // rm checklists
// //     getRMChecklists: builder.query({
// //       query: () => "/checklist/rm/my-checklists",
// //       // providesTags: ["Checklist"],
// //       providesTags: (result, error, id) => [{ type: "Checklist", id }],
// //     }),

// //     getRmQueue: builder.query({
// //       query: (coCreatorId) => `/checklist/${coCreatorId}`,
// //       providesTags: ["Checklist"],
// //     }),

// //     updateDocument: builder.mutation({
// //       query: (data) => ({ url: "/update-document", method: "PUT", body: data }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //     coCheckApproval: builder.mutation({
// //       query: (id) => ({
// //         url: `/checklist/${id}/co-check`,
// //         method: "PUT",
// //       }),
// //       invalidatesTags: ["Checklist"],
// //     }),

// //     uploadDocument: builder.mutation({
// //       query: (formData) => ({
// //         url: "/checklist/upload",
// //         method: "POST",
// //         body: formData,
// //       }),
// //     }),

// //     requestDeferral: builder.mutation({
// //       query: (body) => ({
// //         url: "/checklist/deferral",
// //         method: "POST",
// //         body,
// //       }),
// //     }),

// //     // submitRmChecklist: builder.mutation({
// //     //   query: (body) => ({
// //     //     url: "/checklist/rm-submit",
// //     //     method: "POST",
// //     //     body,
// //     //   }),
// //     // }),
// //   }),
// // });

// // export const {
// //   useCreateChecklistMutation,
// //   useGetAllCoCreatorChecklistsQuery,
// //   useCreateCoCreatorChecklistMutation,
// //   useUploadDocumentsMutation,
// //   useDeferDocumentMutation,
// //   useCoCreateReviewMutation,
// //   useCoCheckApprovalMutation,
// //   useGetChecklistsQuery,
// //   useGetChecklistByIdQuery,
// //   useGetChecklistByDclNoQuery,
// //   useGetRmQueueQuery,
// //   useGetRMChecklistsQuery,
// //   useUpdateDocumentMutation,
// //   useUpdateChecklistMutation,
// //   useUploadDocumentMutation,
// //   useRequestDeferralMutation,
// //   useSubmitRmChecklistMutation,
// //   useUpdateChecklistStatusMutation,
// // } = checklistApi;
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const checklistApi = createApi({
//   reducerPath: "checklistApi",
//   baseQuery: fetchBaseQuery({
//     baseUrl: "http://localhost:5000/api",

//     prepareHeaders: (headers, { getState }) => {
//       const token = getState().auth.token;
//       if (token) headers.set("authorization", `Bearer ${token}`);
//       return headers;
//     },
//   }),

//   tagTypes: ["Checklist"],

//   endpoints: (builder) => ({

//       // ---------------- CO-CREATOR ----------------

//     getAllCoCreatorChecklists: builder.query({
//       query: () => "cocreatorChecklist",
//       providesTags: ["Checklist"],
//     }),
//     getCoCreatorChecklistById: builder.query({
//       query: (id) => `cocreatorChecklist/${id}`,
//       providesTags: ["Checklist"],
//     }),
//     getCoCreatorChecklistByDclNo: builder.query({
//       query: (dclNo) => `cocreatorChecklist/dcl/${dclNo}`,
//       providesTags: ["Checklist"],
//     }),
//     getSpecificChecklistsByCreator: builder.query({
//       query: (creatorId) => `cocreatorChecklist/creator/${creatorId}`,
//       providesTags: ["Checklist"],
//     }),

//     getCoCreatorActiveChecklists: builder.query({
//       query: () => "cocreatorChecklist/cocreator/active",
//       providesTags: ["Checklist"],
//     }),

//     createCoCreatorChecklist: builder.mutation({
//       query: (data) => ({
//         url: "cocreatorChecklist",
//         method: "POST",
//         body: data,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),
//     updateCoCreatorChecklist: builder.mutation({
//       query: ({ id, data }) => ({
//         url: `cocreatorChecklist/${id}`,
//         method: "PUT",
//         body: data,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     submitChecklistToRM: builder.mutation({
//       query: ({ id }) => ({
//         url: `cocreatorChecklist/${id}/submit-to-rm`,
//         method: "POST",
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     submitChecklistToCoChecker: builder.mutation({
//       query: ({ id }) => ({
//         url: `cocreatorChecklist/${id}/submit-to-cochecker`,
//         method: "POST",
//       }),
//       invalidatesTags: ["Checklist"],
//     }),
//     addDocument: builder.mutation({
//       query: ({ id, data }) => ({
//         url: `cocreatorChecklist/${id}/documents`,
//         method: "POST",
//         body: data,
//       }),
//       invalidatesTags: ["Document"],
//     }),
//     updateDocument: builder.mutation({
//       query: ({ id, docId, data }) => ({
//         url: `cocreatorChecklist/${id}/documents/${docId}`,
//         method: "PATCH",
//         body: data,
//       }),
//       invalidatesTags: ["Document"],
//     }),
//     deleteDocument: builder.mutation({
//       query: ({ id, docId }) => ({
//         url: `cocreatorChecklist/${id}/documents/${docId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["Document"],
//     }),
//     searchCustomer: builder.query({
//       query: (q) => ({
//         url: "cocreatorChecklist/search/customer",
//         params: { q },
//       }),
//       providesTags: ["Customer"],
//     }),

//     // ---------------- CHECKER ----------------
//     getCheckerActiveDCLs: builder.query({
//       query: () => "checkerChecklist/active-dcls",
//       providesTags: ["Checklist"],
//     }),
//     getCheckerMyQueue: builder.query({
//       query: (checkerId) => `checkerChecklist/my-queue/${checkerId}`,
//       providesTags: ["Checklist"],
//     }),
//     getCompletedDCLsForChecker: builder.query({
//       query: (checkerId) => `checkerChecklist/completed/${checkerId}`,
//       providesTags: ["Checklist"],
//     }),
//     getCheckerDclById: builder.query({
//       query: (id) => `checkerChecklist/dcl/${id}`,
//       providesTags: ["Checklist"],
//     }),
//     updateCheckerDclStatus: builder.mutation({
//       query: ({ id, data }) => ({
//         url: `checkerChecklist/dcl/${id}`,
//         method: "PUT",
//         body: data,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),
//     approveCheckerDcl: builder.mutation({
//       query: (id) => ({
//         url: `checkerChecklist/approve/${id}`,
//         method: "PATCH",
//       }),
//       invalidatesTags: ["Checklist"],
//     }),
//     rejectCheckerDcl: builder.mutation({
//       query: (id) => ({
//         url: `checkerChecklist/reject/${id}`,
//         method: "PATCH",
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     // ---------------- RM ----------------
//     getRMQueue: builder.query({
//       query: (rmId) => `rmChecklist/${rmId}/myqueue`,
//       providesTags: ["Checklist"],
//     }),
//     submitChecklistToCoCreator: builder.mutation({
//       query: (data) => ({
//         url: "rmChecklist/submitChecklistToCoCreator",
//         method: "POST",
//         body: data,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),
//     getCompletedDclsForRm: builder.query({
//       query: (rmId) => `rmChecklist/completed/rm/${rmId}`,
//       providesTags: ["Checklist"],
//     }),
//     getChecklistByIdRM: builder.query({
//       query: (id) => `rmChecklist/${id}`,
//       providesTags: ["Checklist"],
//     }),
//     deleteDocumentFileRM: builder.mutation({
//       query: ({ checklistId, documentId }) => ({
//         url: `rmChecklist/${checklistId}/document/${documentId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["Document"],
//     }),
//     getRmNotifications: builder.query({
//       query: (params) => ({
//         url: "rmChecklist/notifications/rm",
//         params,
//       }),
//       providesTags: ["Notification"],
//     }),
//     markRmNotificationAsRead: builder.mutation({
//       query: ({ notificationId }) => ({
//         url: `rmChecklist/notifications/rm/${notificationId}`,
//         method: "PUT",
//       }),
//       invalidatesTags: ["Notification"],
//     }),

//     /* ------------------- CREATE CHECKLIST ------------------- */
//     // createChecklist: builder.mutation({
//     //   query: (data) => ({
//     //     url: "/checklist",
//     //     method: "POST",
//     //     body: data,
//     //   }),
//     //   invalidatesTags: ["Checklist"],
//     // }),

//     getChecklists: builder.query({
//       query: () => "/checklist",
//       providesTags: ["Checklist"],
//     }),

//     /* ------------------- GET CHECKLISTS ------------------- */
//     // getChecklistById: builder.query({
//     //   query: (id) => `/checklist/id/${id}`,
//     //   providesTags: ["Checklist"],
//     // }),

//     // getChecklistByDclNo: builder.query({
//     //   query: (dclNo) => `/checklist/dcl/${dclNo}`,
//     //   providesTags: ["Checklist"],
//     // }),

//     // getChecklists: builder.query({
//     //   query: () => "/checklist",
//     //   providesTags: ["Checklist"],
//     // }),

//     // submit checklist to rm
//     //  submitChecklistToRM: builder.mutation({
//     //   query: ({ id }) => ({
//     //     url: `cocreatorChecklist/${id}/submit-to-rm`,
//     //     method: "POST",
//     //   }),
//     //   inva
//     // lidatesTags: ["Checklist"],
//     // }),

//     // Co creator submits checklist to Rm
//     submitChecklistToRM: builder.mutation({
//       query: ({ id, body }) => ({
//         url: `/cocreatorChecklist/${id}/submit-to-rm`,
//         method: "POST",
//         body,
//       }),
//     }),

//     // Rm submits checklist to co-creator for review

//      rmSubmitChecklistToCoCreator: builder.mutation({
//       query: (payload) => ({
//         url: "/rmChecklist/rm-submit-to-co-creator",
//         method: "POST",
//         body: payload,
//       }),
//     }),

//     /* ------------------- UPDATE CHECKLIST ------------------- */
//     updateChecklist: builder.mutation({
//       query: ({ checklistId, ...patch }) => ({
//         url: `/checklists/${checklistId}`,
//         method: "PATCH",
//         body: patch,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     updateChecklistStatus: builder.mutation({
//       query: ({ checklistId, ...payload }) => ({
//         url: `/checklist/${checklistId}/checklist-status`,
//         method: "PATCH",
//         body: payload,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     /* ------------------- RM SUBMIT ------------------- */
//     // submitRmChecklist: builder.mutation({
//     //   query: (payload) => ({
//     //     url: "/checklist/rm-submit",
//     //     method: "PATCH",
//     //     body: payload,
//     //   }),
//     //   invalidatesTags: ["Checklist"],
//     // }),

//     /* ------------------- CO-CREATOR ------------------- */
//     createCoCreatorChecklist: builder.mutation({
//       query: (data) => ({
//         url: "/cocreatorChecklist",
//         method: "POST",
//         body: data,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     // getAllCoCreatorChecklists: builder.query({
//     //   query: () => "/cocreatorChecklist",
//     //   providesTags: ["Checklist"],
//     // }),

//     /* ------------------- DOCUMENT UPLOAD ------------------- */
//     uploadDocuments: builder.mutation({
//       query: ({ id, documents }) => ({
//         url: `/checklist/${id}/upload`,
//         method: "PUT",
//         body: { documents },
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     // updateDocument: builder.mutation({
//     //   query: (data) => ({
//     //     url: "/update-document",
//     //     method: "PUT",
//     //     body: data,
//     //   }),
//     //   invalidatesTags: ["Checklist"],
//     // }),

//     /* ------------------- DEFERRAL ------------------- */
//     deferDocument: builder.mutation({
//       query: ({ id, docIndex, reason }) => ({
//         url: `/checklist/${id}/defer`,
//         method: "PUT",
//         body: { docIndex, reason },
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     requestDeferral: builder.mutation({
//       query: (body) => ({
//         url: "/checklist/deferral",
//         method: "POST",
//         body,
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     /* ------------------- CO-CHECK & REVIEW ------------------- */
//     coCreateReview: builder.mutation({
//       query: (id) => ({
//         url: `/checklist/${id}/co-create`,
//         method: "PUT",
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     coCheckApproval: builder.mutation({
//       query: (id) => ({
//         url: `/checklist/${id}/co-check`,
//         method: "PUT",
//       }),
//       invalidatesTags: ["Checklist"],
//     }),

//     /* ------------------- RM CHECKLISTS ------------------- */
//     getRMChecklists: builder.query({
//       query: () => "/checklist/rm/my-checklists",
//       providesTags: ["Checklist"],
//     }),

//     getRmQueue: builder.query({
//       query: (coCreatorId) => `/checklist/${coCreatorId}`,
//       providesTags: ["Checklist"],
//     }),
//   }),
// });

// export const {
//   useCreateChecklistMutation,
//   // useGetAllCoCreatorChecklistsQuery,
//   useCreateCoCreatorChecklistMutation,
//   useUploadDocumentsMutation,
//   useDeferDocumentMutation,
//   useCoCreateReviewMutation,
//   useCoCheckApprovalMutation,
//   useGetChecklistsQuery,
//   useGetChecklistByIdQuery,
//   useGetChecklistByDclNoQuery,
//   useGetRmQueueQuery,
//   useGetRMChecklistsQuery,
//   // useUpdateDocumentMutation,
//   useUpdateChecklistMutation,
//   useUploadDocumentMutation,
//   useRequestDeferralMutation,
//   // useSubmitRmChecklistMutation,
//   useUpdateChecklistStatusMutation,
//   // useSubmitChecklistToRMMutation,
//   useRmSubmitChecklistToCoCreatorMutation,

//   // updated

//    // CO-Creator
//   useGetAllCoCreatorChecklistsQuery,
//   useGetCoCreatorChecklistByIdQuery,
//   useGetCoCreatorChecklistByDclNoQuery,
//   useGetSpecificChecklistsByCreatorQuery,
//   useGetCoCreatorActiveChecklistsQuery,
//   // useCreateCoCreatorChecklistMutation,
//   useUpdateCoCreatorChecklistMutation,
//   useSubmitChecklistToRMMutation,
//   useSubmitChecklistToCoCheckerMutation,
//   useAddDocumentMutation,
//   useUpdateDocumentMutation,
//   useDeleteDocumentMutation,
//   useSearchCustomerQuery,

//   // Checker
//   useGetCheckerActiveDCLsQuery,
//   useGetCheckerMyQueueQuery,
//   useGetCompletedDCLsForCheckerQuery,
//   useGetCheckerDclByIdQuery,
//   useUpdateCheckerDclStatusMutation,
//   useApproveCheckerDclMutation,
//   useRejectCheckerDclMutation,

//   // RM
//   useGetRMQueueQuery,
//   useSubmitChecklistToCoCreatorMutation,
//   useGetCompletedDclsForRmQuery,
//   useGetChecklistByIdRMQuery,
//   useDeleteDocumentFileRMMutation,
//   useGetRmNotificationsQuery,
//   useMarkRmNotificationAsReadMutation,
// } = checklistApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const checklistApi = createApi({
  reducerPath: "checklistApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Checklist", "Document", "Notification", "Customer"],

  endpoints: (builder) => ({
    /* ================= CO-CREATOR ================= */

    getAllCoCreatorChecklists: builder.query({
      query: () => "cocreatorChecklist",
      providesTags: ["Checklist"],
    }),

    getCoCreatorChecklistById: builder.query({
      query: (id) => `cocreatorChecklist/${id}`,
      providesTags: ["Checklist"],
    }),

    getCoCreatorChecklistByDclNo: builder.query({
      query: (dclNo) => `cocreatorChecklist/dcl/${dclNo}`,
      providesTags: ["Checklist"],
    }),

    getSpecificChecklistsByCreator: builder.query({
      query: (creatorId) => `cocreatorChecklist/creator/${creatorId}`,
      providesTags: ["Checklist"],
    }),

    getCoCreatorActiveChecklists: builder.query({
      query: () => "cocreatorChecklist/cocreator/active",
      providesTags: ["Checklist"],
    }),

    createCoCreatorChecklist: builder.mutation({
      query: (data) => ({
        url: "cocreatorChecklist",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Checklist"],
    }),

    // update status

    updateChecklistStatus: builder.mutation({
      query: (payload) => ({
        url: "/cocreatorChecklist/update-status",
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: ["Checklist"],
    }),

    updateCheckerStatus: builder.mutation({
      query: (payload) => {
        console.log(
          "RTK Query: Sending payload to updateCheckerStatus:",
          payload
        );

        return {
          url: "checkerChecklist/update-status",
          method: "PATCH",
          body: payload, // The payload should contain { id: '...', action: '...' }
        };
      },
      invalidatesTags: ["Checklist"],
    }),

    updateCoCreatorChecklist: builder.mutation({
      query: ({ id, data }) => ({
        url: `cocreatorChecklist/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Checklist"],
    }),

    submitChecklistToRM: builder.mutation({
      query: ({ id, body }) => ({
        url: `cocreatorChecklist/${id}/submit-to-rm`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Checklist"],
    }),

    submitChecklistToCoChecker: builder.mutation({
      query: ({ id }) => ({
        url: `cocreatorChecklist/${id}/submit-to-cochecker`,
        method: "POST",
      }),
      invalidatesTags: ["Checklist"],
    }),

    addDocument: builder.mutation({
      query: ({ id, data }) => ({
        url: `cocreatorChecklist/${id}/documents`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Document"],
    }),

    updateDocument: builder.mutation({
      query: ({ id, docId, data }) => ({
        url: `cocreatorChecklist/${id}/documents/${docId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Document"],
    }),

    deleteDocument: builder.mutation({
      query: ({ id, docId }) => ({
        url: `cocreatorChecklist/${id}/documents/${docId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Document"],
    }),

    searchCustomer: builder.query({
      query: (q) => ({
        url: "cocreatorChecklist/search/customer",
        params: { q },
      }),
      providesTags: ["Customer"],
    }),

    /* ================= CHECKER ================= */

    getCheckerActiveDCLs: builder.query({
      query: () => "checkerChecklist/active-dcls",
      providesTags: ["Checklist"],
    }),

    getCheckerMyQueue: builder.query({
      query: (checkerId) => `checkerChecklist/my-queue/${checkerId}`,
      providesTags: ["Checklist"],
    }),

    getCompletedDCLsForChecker: builder.query({
      query: (checkerId) => `checkerChecklist/completed/${checkerId}`,
      providesTags: ["Checklist"],
    }),

    getCheckerDclById: builder.query({
      query: (id) => `checkerChecklist/dcl/${id}`,
      providesTags: ["Checklist"],
    }),

    updateCheckerDclStatus: builder.mutation({
      query: ({ id, data }) => ({
        url: `checkerChecklist/dcl/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Checklist"],
    }),

    approveCheckerDcl: builder.mutation({
      query: (id) => ({
        url: `checkerChecklist/approve/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Checklist"],
    }),

    rejectCheckerDcl: builder.mutation({
      query: (id) => ({
        url: `checkerChecklist/reject/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Checklist"],
    }),

    /* ================= RM ================= */

    getRMQueue: builder.query({
      query: (rmId) => `rmChecklist/${rmId}/myqueue`,
      providesTags: ["Checklist"],
    }),

    getChecklistByIdRM: builder.query({
      query: (id) => `rmChecklist/${id}`,
      providesTags: ["Checklist"],
    }),

    getCompletedDclsForRm: builder.query({
      query: (rmId) => `rmChecklist/completed/rm/${rmId}`,
      providesTags: ["Checklist"],
    }),

    rmSubmitChecklistToCoCreator: builder.mutation({
      query: (payload) => ({
        url: "rmChecklist/rm-submit-to-co-creator",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Checklist"],
    }),

    deleteDocumentFileRM: builder.mutation({
      query: ({ checklistId, documentId }) => ({
        url: `rmChecklist/${checklistId}/document/${documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Document"],
    }),

    getRmNotifications: builder.query({
      query: (params) => ({
        url: "rmChecklist/notifications/rm",
        params,
      }),
      providesTags: ["Notification"],
    }),

    markRmNotificationAsRead: builder.mutation({
      query: ({ notificationId }) => ({
        url: `rmChecklist/notifications/rm/${notificationId}`,
        method: "PUT",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  // CO-CREATOR
  useGetAllCoCreatorChecklistsQuery,
  useGetCoCreatorChecklistByIdQuery,
  useGetCoCreatorChecklistByDclNoQuery,
  useGetSpecificChecklistsByCreatorQuery,
  useGetCoCreatorActiveChecklistsQuery,
  useCreateCoCreatorChecklistMutation,
  useUpdateCoCreatorChecklistMutation,
  useSubmitChecklistToRMMutation,
  useSubmitChecklistToCoCheckerMutation,
  useAddDocumentMutation,
  useUpdateDocumentMutation,
  useDeleteDocumentMutation,
  useSearchCustomerQuery,

  useUpdateChecklistStatusMutation,

  // CHECKER
  useGetCheckerActiveDCLsQuery,
  useGetCheckerMyQueueQuery,
  useGetCompletedDCLsForCheckerQuery,
  useGetCheckerDclByIdQuery,
  useUpdateCheckerDclStatusMutation,
  useApproveCheckerDclMutation,
  useRejectCheckerDclMutation,
  useUpdateCheckerStatusMutation,

  // RM
  useGetRMQueueQuery,
  useGetChecklistByIdRMQuery,
  useGetCompletedDclsForRmQuery,
  useRmSubmitChecklistToCoCreatorMutation,
  useDeleteDocumentFileRMMutation,
  useGetRmNotificationsQuery,
  useMarkRmNotificationAsReadMutation,
} = checklistApi;
