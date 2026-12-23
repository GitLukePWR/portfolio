const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

export const countWord = (count: number) => words[count] ?? String(count)

export const sentenceCase = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
