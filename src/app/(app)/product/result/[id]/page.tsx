"use client";

import { getSingleResult } from '@/lib/api-calls';
import { IResult } from '@/lib/models/models';
import { QUERY_KEY } from '@/lib/rbac';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import React, { useState } from 'react'

type Props = {}

const ResultDetails = (props: Props) => {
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

  if(isLoading){
    return (
      <div>Loading....</div>
    )
  };

  return (
    <div>
      <h2 className='font-semibold text-2xl my-4'>Result Details</h2>
      <div>
        <p>Result Name: {result?.id}</p>
        <p>Comments: {result?.comment}</p>
      </div>
    </div>
  )
}

export default ResultDetails