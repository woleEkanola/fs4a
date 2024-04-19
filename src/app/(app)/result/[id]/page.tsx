"use client";

import { getSingleResult } from "@/lib/api-calls";
import { IResult } from "@/lib/models/models";
import { QUERY_KEY } from "@/lib/rbac";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { useState } from "react";

const ResultDetails = () => {
  const [result, setResult] = useState<IResult>();
  const params = useParams() as { id: string };

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_SINGLE_RESULT],
    queryFn: async () => {
      if (!params.id) return;
      const { data, error, validationErrors } = await getSingleResult(params.id);

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setResult(data);
      }

      return data;
    },
  });

  if(isLoading) {
    return (
      <div>Loading...</div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold my-4">Result Details</h2>
      <div>
        <p>Result Value: {result?.value}</p>
        <p>Result Comment: {result?.comment}</p>
      </div>
    </div>
  );
};

export default ResultDetails;
