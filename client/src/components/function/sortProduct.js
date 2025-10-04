export const sortByPrice = (products, descending) => {
    const sorted = [...products];
    for (let i = 0; i < sorted.length - 1; i++) {
      for (let j = 0; j < sorted.length - i - 1; j++) {
        const useDescending = Number(sorted[j].price) < Number(sorted[j + 1].price)
        const useAscending = Number(sorted[j].price) > Number(sorted[j + 1].price)
        if (descending === true ? useDescending : useAscending) {
          [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
        }
      }
    }
    return sorted;
}
export const sortByTitleAsc = (titleAscending) => {
    const sorted = [...products];
    for (let i = 0; i < sorted.length - 1; i++) {
      for (let j = 0; j < sorted.length - i - 1; j++) {
        const useTitleAscending=(sorted[j].title.toLowerCase() > sorted[j + 1].title.toLowerCase())
        const useTitleDescending=(sorted[j].title.toLowerCase() < sorted[j + 1].title.toLowerCase())
        if  (titleAscending?useTitleAscending:useTitleDescending){
          [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
        }
      }
    }
    return sorted;
  };

