"use client";

import React, { useState, useEffect } from 'react';
import { getProducts, getProductFeedbackResponses } from '@/lib/api-calls';
import { IProduct } from '@/lib/models/models';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { format } from 'date-fns';

interface FeedbackResponseData {
  questions: any[];
  responses: any[];
}

export default function ResponsesPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [responseData, setResponseData] = useState<FeedbackResponseData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      fetchProductResponses(selectedProduct);
    }
  }, [selectedProduct]);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();
      if (response.data) {
        setProducts(response.data);
        if (response.data.length > 0) {
          setSelectedProduct(response.data[0].id);
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchProductResponses = async (productId: string) => {
    setLoading(true);
    try {
      const response = await getProductFeedbackResponses(productId);
      if (response.data) {
        setResponseData(response.data);
      }
    } catch (error) {
      console.error('Error fetching product responses:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatValue = (value: string, questionType?: string) => {
    if (!value) return '-';
    
    if (questionType === 'boolean') {
      return value === 'true' ? 'Yes' : 'No';
    }
    
    if (questionType === 'number') {
      return value;
    }
    
    return value;
  };

  const selectedProductData = products.find(p => p.id === selectedProduct);

  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">No products found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Feedback Responses</h1>
        <p className="text-gray-600 mt-2">View feedback responses organized by product</p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Product
        </label>
        <Select value={selectedProduct} onValueChange={setSelectedProduct}>
          <SelectTrigger className="w-full max-w-md">
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                <div className="flex flex-col">
                  <span className="font-medium">{product.name}</span>
                  <span className="text-xs text-gray-500">{product.description}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedProductData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{selectedProductData.name} - Feedback Responses</span>
              {responseData && (
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {responseData.responses.length} responses
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <p className="text-gray-500">Loading responses...</p>
              </div>
            ) : responseData && responseData.responses.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Batch</TableHead>
                      <TableHead>Feedback</TableHead>
                      <TableHead>Date</TableHead>
                      {responseData.questions.map((question) => (
                        <TableHead key={question.id} className="min-w-[200px]">
                          <div className="flex flex-col">
                            <span className="font-medium">{question.name}</span>
                            <span className="text-xs text-gray-500 capitalize">
                              {question.type?.replace('_', ' ') || 'text'}
                            </span>
                          </div>
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {responseData.responses.map((response, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {response.batch_name}
                        </TableCell>
                        <TableCell>{response.feedback_name}</TableCell>
                        <TableCell>
                          {format(new Date(response.created_at), 'MMM dd, yyyy')}
                        </TableCell>
                        {responseData.questions.map((question) => (
                          <TableCell key={question.id}>
                            <div className="space-y-1">
                              <div className="font-medium">
                                {formatValue(response[`question_${question.id}`], question.type)}
                              </div>
                              {response[`comment_${question.id}`] && (
                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                  {response[`comment_${question.id}`]}
                                </div>
                              )}
                            </div>
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="flex items-center justify-center h-32">
                <p className="text-gray-500">No feedback responses found for this product</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
} 