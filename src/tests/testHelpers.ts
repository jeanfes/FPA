export const flushPromises = () => new Promise<void>(resolve => setTimeout(resolve, 0));

export const toDateString = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
};

export const getRevisionDate = (releaseDate: Date) => {
    const revision = new Date(releaseDate);
    revision.setFullYear(revision.getFullYear() + 1);
    return revision;
};

export const createMockNavigation = () => ({
    goBack: jest.fn(),
    navigate: jest.fn(),
    setOptions: jest.fn(),
});
