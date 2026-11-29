-- Avoid re-evaluating auth.uid() for every row in notification preference policies.
alter policy "Users can read their email notification preferences"
  on public.email_notification_preferences
  using (user_id = (select auth.uid()));

alter policy "Users can create their email notification preferences"
  on public.email_notification_preferences
  with check (user_id = (select auth.uid()));

alter policy "Users can update their email notification preferences"
  on public.email_notification_preferences
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
