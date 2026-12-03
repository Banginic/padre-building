"use client";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { LoadingBTN } from "@/components/index";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpSchema, SignUpSchemaType } from "../schemas/signUpSchema";
import { useMutate } from "@/hooks/useMutate";
import { UserTypes } from "../types";
import { createUser } from "../actions/createUser";
import { useTranslation } from "react-i18next";

function UserForm({
  closeForm,
}: {
  closeForm: Dispatch<SetStateAction<boolean>>;
}) {
  const { t } = useTranslation("auth");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleSubmitSuccess() {
    reset();
    closeForm(false);
  }

  const { mutate, isPending } = useMutate<UserTypes, SignUpSchemaType>({
    mutationFn: createUser,
    queriesToInvalidate: [["Category"]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<SignUpSchemaType>({
    resolver: zodResolver(SignUpSchema),
  });

  const onSubmit = async (data: SignUpSchemaType) => {
    mutate(data);
  };

  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-lg mx-auto relative">
      <Button
        onClick={() => closeForm(false)}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>{t("createAccount")}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {t("signUpState")}
        </CardDescription>
      </CardHeader>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 text-foreground"
      >
        <div className="grid  gap-4">
          <div className="space-y-2 ">
            <Label htmlFor="name" className="text-muted-foreground">
              {t("fullName")}
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                placeholder="John Smith"
                className="pl-8"
                {...register("name", { required: true })}
              />
            </div>
            {errors.name && (
              <p className="text-sm text-pink-400 m-1">{errors.name.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-muted-foreground">
            {t("phone")}
          </Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="+237 677 00 33 88"
              {...register("phone", { required: true })}
              className="pl-10"
            />
          </div>
          {errors.phone && (
            <p className="text-sm text-pink-400 m-1">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-muted-foreground">
            {t("email")}
          </Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="example@email.com"
              {...register("email", { required: true })}
              className="pl-10"
            />
          </div>
          {errors.email && (
            <p className="text-sm text-pink-400 m-1">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-muted-foreground">
            {t("password")}
          </Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder={t('password')}
              {...register("password", { required: true })}
              className="pl-10 pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 shadow-0 h-full px-3 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
          {errors.password && (
            <p className="text-sm text-pink-400 m-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-muted-foreground">
            {t("confirmPassword")}
          </Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder={t('confirmPassword')}
              {...register("confirmPassword", { required: true })}
              className="pl-10 pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 shadow-0 top-0 h-full px-3 hover:bg-transparent"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
            </Button>
          </div>
          {errors.confirmPassword && (
            <p className="text-sm text-pink-400 m-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <input
            id="terms"
            type="checkbox"
            className="h-4 w-4 rounded border-border text-primary focus:ring-primary focus:ring-offset-0"
            required
          />
          <Label htmlFor="terms" className="text-sm text-muted-foreground">
            {t("accept")}{" "}
            <Link
              href="/footer/terms"
              className="text-primary hover:text-accent transition-colors"
            >
              {t("terms")}
            </Link>{" "}
            {t("and")}{" "}
            <Link
              href="/footer/privacy"
              className="text-primary hover:text-accent transition-colors"
            >
              {t("privacy")}
            </Link>
          </Label>
        </div>

        <Button disabled={isPending} type="submit" className="w-full mt-4 ">
          {" "}
          {isPending ? <LoadingBTN message="Creating..." /> : t("register")}
        </Button>
      </form>
    </Card>
  );
}

export default UserForm;
