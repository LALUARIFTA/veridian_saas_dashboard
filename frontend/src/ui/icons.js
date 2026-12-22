import {
  AlertTriangle, ArrowRight, Bot, Briefcase, Building2, Check, CheckCircle,
  CheckCircle2, ChevronDown, ChevronRight, History, Key, LayoutDashboard, Menu,
  MoreHorizontal, PauseCircle, Pencil, PlayCircle, Plus, RefreshCw, RotateCcw,
  Search, ShieldAlert, ShieldCheck, Sliders, Trash2, Undo2, Users, Wrench, X,
  createIcons,
} from 'lucide';

const icons = {
  AlertTriangle, ArrowRight, Bot, Briefcase, Building2, Check, CheckCircle,
  CheckCircle2, ChevronDown, ChevronRight, History, Key, LayoutDashboard, Menu,
  MoreHorizontal, PauseCircle, Pencil, PlayCircle, Plus, RefreshCw, RotateCcw,
  Search, ShieldAlert, ShieldCheck, Sliders, Trash2, Undo2, Users, Wrench, X,
};

export function renderIcons(root = document) {
  createIcons({ icons, root, attrs: { 'aria-hidden': 'true' } });
}
