/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import storiesData from './data/stories.json';

export default function App() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">چیرۆکە کورتەکانی کوردی سۆرانی</h1>
      {Object.entries(storiesData).map(([key, story]) => (
        <div key={key} className="mb-8 p-4 border rounded-lg">
          <h2 className="text-xl font-semibold">{story.title}</h2>
          <p className="mt-2 text-gray-700">{story.content}</p>
        </div>
      ))}
    </div>
  );
}

