/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Sort ranges by start time
  const sorted = ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = sorted[0];

  for (let i = 1; i < sorted.length; i++) {

    const [start, end] = sorted[i];
    const [currStart, currEnd] = current;

    if (start <= currEnd + threshold) {
      current[1] = Math.max(currEnd, end);
    } 
    else {
      merged.push(current);
      current = [start, end];
    }
  }

  merged.push(current);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
