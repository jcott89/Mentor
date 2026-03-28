import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { SignUpPage } from "./pages/SignUpPage";
import { OnboardingQuestion1 } from "./pages/OnboardingQuestion1";
import { OnboardingQuestion2 } from "./pages/OnboardingQuestion2";
import { OnboardingQuestion3 } from "./pages/OnboardingQuestion3";
import { OnboardingQuestion4 } from "./pages/OnboardingQuestion4";
import { CompletionPage } from "./pages/CompletionPage";
import { Dashboard } from "./pages/Dashboard";
import { InterviewModule } from "./pages/InterviewModule";
import { ConfidenceBuilding } from "./pages/ConfidenceBuilding";
import { HandlingStress } from "./pages/HandlingStress";
import { CareerPlan } from "./pages/CareerPlan";
import { SMARTGoals } from "./pages/SMARTGoals";
import { TShapedProfessional } from "./pages/TShapedProfessional";
import { CareerStageNavigation } from "./pages/CareerStageNavigation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/signup",
    Component: SignUpPage,
  },
  {
    path: "/onboarding/1",
    Component: OnboardingQuestion1,
  },
  {
    path: "/onboarding/2",
    Component: OnboardingQuestion2,
  },
  {
    path: "/onboarding/3",
    Component: OnboardingQuestion3,
  },
  {
    path: "/onboarding/4",
    Component: OnboardingQuestion4,
  },
  {
    path: "/complete",
    Component: CompletionPage,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/interview",
    Component: InterviewModule,
  },
  {
    path: "/learning-module/:id",
    Component: InterviewModule,
  },
  {
    path: "/confidence-building",
    Component: ConfidenceBuilding,
  },
  {
    path: "/handling-stress",
    Component: HandlingStress,
  },
  {
    path: "/career-plan",
    Component: CareerPlan,
  },
  {
    path: "/smart-goals",
    Component: SMARTGoals,
  },
  {
    path: "/t-shaped-professional",
    Component: TShapedProfessional,
  },
  {
    path: "/career-stage-navigation",
    Component: CareerStageNavigation,
  },
]);