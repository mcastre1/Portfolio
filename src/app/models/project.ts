export interface Project {
    title: string;
    images: string[];
    subTitle: string;
    frameworks: string;
    features: string[];
    challenges: string[];
    lessonsLearned: string[];
    languages: {
        name:string;
        percentage:number;
        color:string;
    }[];
}